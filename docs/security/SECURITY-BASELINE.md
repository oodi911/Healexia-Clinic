# Security Baseline — Planning

- Threat model public forms, admin access, patient records, file uploads, and integrations.
- Enforce RBAC and record-level authorization on the backend for every sensitive operation.
- Require MFA for privileged roles; secure cookies/sessions; rate-limit login and public forms.
- Validate inputs, encode outputs, protect against common web vulnerabilities, and audit dependencies.
- Encrypt traffic; encrypt sensitive data and backups at rest where supported; manage keys separately.
- Minimize patient data collection and define retention, consent, access, export, and deletion policies.
- Keep audit logs for privileged access and data changes while avoiding secrets and unnecessary sensitive payloads.
- Verify backup integrity and perform isolated restore drills.

No system can be guaranteed 100% secure. These controls reduce risk and must be tested and maintained.
