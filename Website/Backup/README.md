# Website Backup

This folder is reserved for recoverable website source/configuration backups and manifests. It is not a substitute for Git or an independent off-site backup.

Never store production secrets in plaintext. Exclude dependencies, build outputs, caches, and unrelated personal data. Record backup ID, timestamp, app version/commit, included components, integrity result, and restore procedure in `manifests/`.
