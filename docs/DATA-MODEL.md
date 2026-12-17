# Healexia Clinic — Canonical Data Model (Draft)

**Status:** Logical model for engineering review; no production database has been provisioned or migrated.

## Core tenancy and access
- `clinics`: id, legal_name, display_name, timezone, default_locale, status.
- `branches`: id, clinic_id, name, address, timezone, phone, status.
- `users`: id, email, phone, identity_provider_subject, status, mfa_enrolled_at, last_login_at.
- `roles`: id, key, display_name, scope_type.
- `permissions`: id, key, description.
- `role_permissions`: role_id, permission_id.
- `user_role_assignments`: user_id, role_id, clinic_id, branch_id (nullable only for clinic-wide roles).
- `sessions`: id, user_id, created_at, expires_at, revoked_at, device_label (never store raw bearer secrets).

## Clinic operations
- `specialties`: id, clinic_id, name, public_description, status.
- `services`: id, clinic_id, specialty_id, name, public_description, duration_minutes, price_minor_units (nullable), currency, status, public_visibility.
- `clinicians`: id, clinic_id, user_id (nullable), display_name, credentials, public_bio, status.
- `clinician_services`: clinician_id, service_id, branch_id.
- `branch_hours`: branch_id, weekday, opens_at, closes_at, is_closed.
- `branch_closures`: branch_id, starts_at, ends_at, reason_internal.

## Patient administration
- `patients`: id, clinic_id, preferred_name, legal_name (restricted), date_of_birth (restricted, optional), created_at, updated_at, status.
- `patient_contacts`: patient_id, contact_type, encrypted_value, verified_at, is_primary.
- `patient_consents`: id, patient_id, consent_type, policy_version, granted_at, withdrawn_at, captured_by_user_id.
- `patient_identifiers`: id, patient_id, identifier_type, encrypted_value, created_at.
- Clinical notes/assessments are a separate restricted domain and are not part of the first administrative release.

Use field-level access policies. Minimize collected fields; never use patient contact or health details as identifiers in logs, analytics or URLs. Apply retention and deletion policy before real records are created.

## Appointments
- `appointment_requests`: id, clinic_id, branch_id, service_id, requested_at, requested_slot_start, requested_slot_end, requester_name, encrypted_contact, consent_version, status, source.
- `appointments`: id, clinic_id, patient_id, branch_id, service_id, clinician_id, starts_at, ends_at, status, created_by, version.
- `appointment_events`: id, appointment_id, from_status, to_status, actor_user_id, reason_code, created_at.
- Enforce no-overlap per clinician/room/branch resource as appropriate using transactional constraints. A public request is not a confirmed appointment.

## Website CMS
- `cms_pages`: id, clinic_id, slug, content_type, status, current_published_revision_id, created_by, updated_by.
- `cms_page_revisions`: id, page_id, locale, title, description, body_json, seo_title, seo_description, revision_number, status, created_by, created_at, approved_by, approved_at, published_at.
- `cms_media`: id, clinic_id, object_key, mime_type, size_bytes, alt_text_ar, alt_text_en, license_source, scan_status, uploaded_by, status.
- `cms_publish_events`: id, page_id, revision_id, actor_user_id, published_at, rollback_of_event_id.
- Store media in private object storage; public delivery uses approved, scanned assets only.

## Enquiries and operations
- `contact_enquiries`: id, clinic_id, name, encrypted_contact, topic, message, consent_version, status, assigned_to, created_at, closed_at.
- `audit_events`: id, clinic_id, actor_user_id, action, resource_type, resource_id, outcome, request_id, created_at, metadata_minimal.
- `notifications`: id, user_id, type, resource_type, resource_id, read_at, created_at.

## Database rules
- UUID primary keys and foreign keys; clinic_id on all clinic-owned records.
- Use transactions for appointment allocation, financial approvals and CMS publication.
- Add indexes for clinic_id + status + created_at; appointment branch/clinician + starts_at; CMS slug + locale + published status.
- Use database constraints for allowed states and unique business keys.
- Keep audit events append-only for application roles; restrict update/delete privileges.
- Encrypt sensitive contact/identifier fields using application-managed keys or an approved managed encryption mechanism.
- Do not store payment card data. Integrate a compliant payment provider if payments are later required.
- Backups must be encrypted and restore-tested; define RPO/RTO with the clinic.
