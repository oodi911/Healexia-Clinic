# Healexia Clinic Platform — API Contract (Draft)

**Status:** Architecture draft only. No API routes in this document are live.

## 1. Application boundary

- Public Website: reads only published, explicitly public content; submits rate-limited contact/booking requests.
- Control Center: authenticated staff application; all writes and private reads require server-side authorization.
- Central API: one modular backend for both applications.
- Canonical database: one source of truth. Never copy patient records into the public website or marketing analytics.
- Initial architecture: modular monolith with clear domain boundaries. Split services only when operational evidence justifies it.

## 2. API conventions

- Base path: `/api/v1`.
- JSON request/response bodies; UTF-8; ISO-8601 timestamps in UTC.
- IDs are opaque UUIDs. Never expose sequential patient IDs.
- List endpoints use cursor pagination: `limit` (default 25, max 100) and `nextCursor`.
- Validate all input on the server. Encode output. Reject unknown fields on sensitive write routes.
- Standard error shape: `{ "error": { "code": "VALIDATION_ERROR", "message": "Safe user-facing message", "requestId": "..." } }`.
- Use 400 validation, 401 unauthenticated, 403 unauthorized, 404 absent/not visible, 409 conflict, 422 business-rule violation, 429 rate limit, and 5xx generic server errors.
- Mutating requests accept an idempotency key where retries could create duplicate bookings, messages, payments or publication events.
- No endpoint may return internal stack traces, SQL, secrets, password hashes, session tokens or unnecessary sensitive fields.

## 3. Identity and authorization

### Roles
- `super_admin`: platform-wide clinic administration.
- `clinic_manager`: clinic operations within assigned clinic.
- `branch_manager`: branch-scoped operations.
- `reception`: appointment and permitted administrative patient workflows.
- `clinician`: only assigned patient/appointment context and approved clinical workflow.
- `finance`: finance records; no clinical notes.
- `hr_manager`: employee and HR records; no patient records.
- `content_editor`: edit website drafts and media metadata.
- `publisher`: approve and publish website content.
- `it_admin`: users, devices and security administration; no default access to clinical content.

Roles are starting templates, not hard-coded authorization rules. Assign granular permissions and scope by clinic/branch. Enforce every decision on the server and deny by default.

### Routes
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh`
- `GET /auth/session`
- `POST /auth/mfa/challenge`
- `POST /auth/mfa/verify`
- `POST /admin/invitations` (privileged)
- `POST /admin/users/:id/disable` (privileged, audited)
- `GET /admin/roles`
- `PUT /admin/roles/:id/permissions` (privileged, audited)

Use a maintained identity/session implementation. Prefer secure, HttpOnly, SameSite cookies for browser sessions, CSRF protection on state-changing requests, short-lived sessions, rotation and revocation. Require MFA for privileged accounts. Bootstrap the first administrator out of band; never place an initial password in source code or browser storage.

## 4. Clinic operations

### Branches and service catalogue
- `GET /branches`
- `POST /branches`
- `PATCH /branches/:id`
- `GET /services`
- `POST /services`
- `PATCH /services/:id`
- `GET /specialties`
- `GET /clinicians`

Branch hours, closures, capacity, service duration and clinician availability must be validated server-side. Do not expose internal notes on public endpoints.

### Appointments
- `GET /appointments` — staff-only, scoped to authorized branches.
- `POST /appointment-requests` — public, rate-limited, anti-abuse protected.
- `POST /appointments/:id/confirm`
- `POST /appointments/:id/reschedule`
- `POST /appointments/:id/cancel`
- `GET /availability?branchId=&serviceId=&date=` — only publish availability safe to disclose.

Use a state machine: `requested → pending_confirmation → confirmed → checked_in → completed`; terminal alternatives include `cancelled` and `no_show`. Rescheduling creates an auditable transition. Prevent double booking with transactional constraints/locking. Public requests are not confirmed bookings until staff/system policy confirms them.

## 5. Patient administration and privacy

- `GET /patients` — strictly authorized, minimal administrative list fields.
- `POST /patients` — authenticated, permitted staff only.
- `GET /patients/:id` — field-level authorization and access audit.
- `PATCH /patients/:id` — validate and audit changed fields.
- `GET /patients/:id/appointments` — authorized context only.
- `POST /patients/:id/consents`
- `GET /patients/:id/consents`

Separate identity/contact details from clinical notes and assessments. The public Website and marketing APIs must never query patient tables. Define lawful basis, consent language, retention, correction, export, deletion, breach response and access policy with the clinic before collecting real patient data. Do not put patient names, phone numbers, clinical details or appointment notes into analytics, URLs, logs or error messages.

## 6. Website CMS

- `GET /public/content/pages/:slug?locale=ar|en` — published content only.
- `GET /public/content/homepage?locale=ar|en` — published content only.
- `GET /cms/pages` — authenticated editor/publisher.
- `POST /cms/pages` — create draft.
- `GET /cms/pages/:id` — permission-scoped draft/revision.
- `PATCH /cms/pages/:id` — edit draft only.
- `POST /cms/pages/:id/submit-review`
- `POST /cms/pages/:id/approve`
- `POST /cms/pages/:id/publish` — publisher permission, optimistic version check and audit event.
- `POST /cms/pages/:id/archive`
- `POST /cms/media` — private upload staging, validation and malware scanning.

CMS states: `draft → in_review → approved → published`; a rejected revision returns to `draft`. Keep immutable revision history. Publishing must be explicit and must not overwrite the live website from an autosave. Public endpoints must never return drafts, private media URLs or editor metadata.

## 7. Contact enquiries

- `POST /public/contact-enquiries` — rate-limited, spam-protected, consent-aware.
- `GET /contact-enquiries` — authenticated staff, assigned queue.
- `PATCH /contact-enquiries/:id/status` — authorized and audited.

Do not use the public contact form to collect medical histories. Display a clear warning not to submit urgent or sensitive clinical information.

## 8. Audit, notifications and reporting

- `GET /audit-events` — tightly restricted, read-only.
- `GET /notifications`
- `POST /notifications/:id/read`
- `GET /reports/operations`
- `GET /reports/finance` — finance role only.

Audit sign-in, failed privileged access, patient record reads/updates, consent changes, appointment transitions, permission changes, finance approvals, media access and publication. Log actor, action, target, timestamp, outcome and request ID; avoid storing full sensitive payloads.

## 9. Minimum release gates

1. Approved clinic privacy/data-handling policy and role matrix.
2. Authentication, MFA for privileged users, secure sessions and server-side authorization tests.
3. Database migrations, backups and verified restore drill.
4. Patient/appointment concurrency and access-control tests.
5. CMS revision, review, publish and rollback tests.
6. Public/private API separation tests.
7. Rate limits, upload validation, dependency/security review and monitoring.
8. Arabic/English, RTL/LTR, accessibility and end-to-end browser QA.

Until these gates pass, the frontend remains a design preview and must not be used for real clinic operations.
