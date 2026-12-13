# Dashboard Restore Guide (to be completed before production)

1. Select a verified backup manifest and confirm the target environment.
2. Restore source and configuration; retrieve secrets separately from the approved secret manager.
3. Restore database snapshots only through the selected database's supported process and only into an isolated target for testing.
4. Verify authentication, role permissions, audit events, CMS draft/publish workflow, patient-data access boundaries, and critical API flows.
5. Run automated tests and document the restore result, RPO/RTO achieved, and any gaps.

Never restore test data over the live production database.
