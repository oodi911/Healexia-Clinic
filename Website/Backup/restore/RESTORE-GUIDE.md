# Website Restore Guide (to be completed before production)

1. Identify the required backup manifest and verify its integrity.
2. Check the target environment and compatible runtime versions.
3. Restore source/configuration from the verified backup; inject secrets from the approved secret manager, never from the archive.
4. Restore content data only using the selected datastore's documented procedure.
5. Run dependency, build, smoke, routing, accessibility, and security checks.
6. Verify public pages and contact/booking flows in a non-production environment.
7. Record the restore outcome and elapsed time.

Do not overwrite production during a restore test.
