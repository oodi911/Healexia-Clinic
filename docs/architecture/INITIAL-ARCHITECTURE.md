# Initial Architecture Proposal

- Two independently deployable frontends: public Website and authenticated Dashboard.
- One central backend/API serving both apps with strict public/private route separation.
- One canonical database; patient and clinical data never duplicated into the public app.
- CMS content uses draft/review/publish states and role-based permissions.
- Private object storage for approved media; safe upload validation and access controls.
- Modular monolith is the initial preference until scale or operational needs justify service separation.

This is a proposal, not an approved technology selection. Framework, ORM, database, hosting, identity/session strategy, and observability stack remain open.
