# Healexia Control Center

## Purpose
A single administrative workspace for Healexia Clinic. The control center is organized into six business areas:

1. Management
2. Marketing
3. Finance
4. Human Resources
5. Website
6. Technology

The general manager is the initial full-access role. The architecture must support department managers and staff accounts later, with permissions assigned by role and department.

## All-pages visual preview (December 2026)
- The preview includes six department workspaces and 36 module pages, plus executive overview and settings.
- All 36 module pages now have dedicated operational concepts: module-specific KPIs, field names, record schemas, sample rows, action labels, side checklists and purpose-built workspace layouts (calendar, finance workflow, CMS publishing, pipelines, directories, attendance, support tickets, security reviews, and more).
- Shared visual components are reused for consistency, but the data model and work area are tailored to each module rather than reusing one generic detail page.
- Navigation, bilingual labels, responsive sidebar, global module search, modal preview actions, table search/status filters, and CSV export of visible sample rows are implemented client-side.
- English desktop/tablet layout uses direction-aware sidebar placement; mobile navigation exposes its expanded state to assistive technology.
- CSV export quotes cells, protects spreadsheet formula prefixes, exports only rows visible after filtering, and handles empty results without creating a misleading file.
- All sample names, figures, statuses, trends and activity are fictional UI data. They are not clinic records and must not be used for decisions.
- Create/edit actions are interaction previews only and do not persist records. CSV export downloads illustrative sample rows.
- This preview remains frontend-only; no authentication, backend, database, live website CMS, real appointments, patient files, finance ledger or employee records are connected.

## Latest preview refinements (December 2026)
- Removed fabricated KPI values and chart bars from department and executive summaries; disconnected sources now show explicit empty states.
- Added a bilingual website page/homepage draft editor with live preview, session-only draft state, and an explicit review gate before any future publish action.
- Disabled patient and appointment data-entry actions in the frontend preview to prevent accidental entry of real personal or health information.
- Added sensitive-workspace warnings for patient, appointment, payroll, employee, user, roles, security, backup and finance areas.
- Improved global search so typing does not rerender the page and steal focus; Enter opens the matching module.
- Added draft API contract and canonical data-model documents at `docs/API-SPEC.md` and `docs/DATA-MODEL.md`. These are engineering drafts, not deployed services or migrations.

## Current foundation
- `Frontend/index.html`: Arabic-first, right-to-left application shell.
- `Frontend/styles.css`: responsive visual system and layouts.
- `Frontend/app.js`: department navigation, module directory, and module search.
- The current screens are a frontend foundation only. They do not connect to a database, live website content, appointments, patient records, finance records, or staff records.
- No authentication is implemented yet. The displayed administrator identity is a visual placeholder, not a verified session.

## Department module map

### Management
- Branches and locations
- Patient and visitor administration
- Appointments and bookings
- Services and specialties
- Customer experience
- Daily operations and KPIs

### Marketing
- Advertising campaigns
- Social media channels
- Leads and enquiries
- Offers and packages
- Marketing content
- Marketing analytics

### Finance
- Revenue
- Expenses
- Invoices and payments
- Budgets
- Payroll and dues
- Financial reports

### Human Resources
- Employee records
- Recruitment
- Attendance
- Leave management
- Performance reviews
- Training and development

### Website
- Page content (Arabic and English)
- Services and clinicians
- Images and media
- Homepage sections
- Contact enquiries
- SEO and publishing settings

### Technology
- User accounts
- Roles and permissions
- Devices and assets
- Security controls
- Backups and recovery
- IT support requests

## Security and implementation requirements
- Never commit passwords, API keys, database credentials, session tokens, or private patient information.
- The initial administrator account must be provisioned server-side through a one-time secure bootstrap flow. Do not hardcode the supplied temporary password in HTML, CSS, JavaScript, source control, or browser storage.
- Store passwords only as strong salted password hashes using a maintained authentication provider/library. Enforce a password change before operational use and recommend multi-factor authentication for privileged accounts.
- Enforce authorization on the server for every protected operation. Hiding a menu item in the browser is not access control.
- Use role-based access control with department-level permissions, least privilege, and an auditable permission-change workflow.
- Keep public website content APIs separate from authenticated management APIs.
- Keep patient and clinical data out of the public website and out of marketing tools unless a separately approved, privacy-reviewed workflow requires limited data.
- Record audit events for sign-in, permission changes, publication, financial actions, and sensitive record access.
- Use environment variables or a managed secret store for runtime secrets. Commit only safe example configuration with placeholder values.

## Recommended delivery sequence
1. Complete the navigation shell and agree on the module scope.
2. Define the central data model, API contracts, roles, and audit events.
3. Implement server-side authentication and initial administrator bootstrap.
4. Build each department's workflows and connect them to the central backend.
5. Connect the Website section to the approved published-content API while preserving the approved public website design.
6. Add automated tests, security review, backup/restore checks, and deployment monitoring.

## Preview and review
- Open the Vercel preview deployment linked from PR #6 to review the current control center.
- The app is static HTML/CSS/JavaScript. For a local preview, open `Dashboard/Frontend/index.html` in a browser, or serve `Dashboard/Frontend/` with any static file server.
- Review the Arabic and English layouts, all six department workspaces, all 36 module pages, department/module table filters, filtered CSV sample export, CMS draft preview, keyboard-accessible dialogs, and mobile navigation.
- A focused review checklist and explicit preview limitations are documented in `docs/CONTROL-CENTER-REVIEW.md`.
- Run dependency-free source checks from the repository root with `node scripts/qa-control-center.mjs`.
- Report requested visual or workflow changes against the preview; do not use sample rows as clinic data.

## Current status
The all-pages control center preview is maintained on `feature/control-center-all-pages-preview` and tracked by Draft PR #6. [Open the latest branch preview](https://healexia-control-center-git-feature-con-f18493-spirit26867-8535.vercel.app). It is a reviewable frontend prototype; operational functionality and backend integration remain pending.
