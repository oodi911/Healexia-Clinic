# Healexia Dashboard — Backend

This directory is reserved for the central clinic-management backend. The current delivery is a frontend design prototype; it is not connected to live patient or clinic data.

## Proposed modules
- Identity, authentication, sessions, MFA policy, RBAC and staff accounts.
- Website CMS and media metadata, with draft/review/publish workflow.
- Clinic profile, service catalogue, locations and operating hours.
- Patient records, appointments, clinical/nutrition notes, follow-ups and consent (only after requirements and lawful handling are defined).
- Audit trail, notifications, reporting and backup orchestration.

## Shared platform rule
Website and Dashboard are separate applications but should use one central backend and canonical data model. Public website endpoints expose only explicitly published public content. Patient/clinical data is never exposed to the public website.

## API contract
Create `docs/API-SPEC.md` before frontend integration. Every route must specify authentication, authorization, validation, data classification, response schema, status codes, and audit requirements.

## Security baseline
Enforce authorization on every server-side operation; use least privilege; MFA for privileged users; secure session lifecycle; rate limiting; safe file upload scanning; encryption in transit and at rest where supported; secrets management; dependency auditing; immutable or protected audit logs; tested backups.
