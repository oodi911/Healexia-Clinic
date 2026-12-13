# Healexia Website — Backend

This directory is reserved for the public website's server-side application. The current delivery is a UI/design prototype only; no production API, authentication, database, or booking integration has been implemented.

## Proposed responsibilities
- Public, published website content API (home, philosophy, services, team, contact details, media metadata).
- Contact and appointment enquiry intake with validation, abuse protection, and consent handling.
- Read-only public endpoints separated from authenticated management endpoints.
- Audit events for content publication and administrative changes.

## Architecture decision pending
The public website and Dashboard should remain separate deployable applications, while consuming one secured central backend/API and one canonical database. Avoid duplicating patient data or maintaining separate databases for each interface. Final framework, hosting, database, and identity provider remain open pending technical review and approval.

## API contract
Document endpoint, method, authentication, authorization, request/response schemas, validation, error codes, and rate limits in `docs/API-SPEC.md` before integration.

## Security baseline
Validate all input server-side; encode output; enforce least privilege; rate-limit public forms; protect secrets in environment configuration; use secure sessions/tokens; log security-relevant events without recording credentials or unnecessary patient data.
