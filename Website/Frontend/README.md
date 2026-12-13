# Healexia Public Website — Frontend Prototype

## Current implementation

A responsive static HTML/CSS/JavaScript homepage prototype with:
- Healexia brand wordmark and supplied banner asset.
- Premium editorial wellness layout.
- English/Arabic language switch with RTL direction support.
- Mobile navigation and WhatsApp/contact links.
- Reduced-motion-aware reveal interactions.
- Service copy limited to the categories supplied by the clinic.

## Preview locally

From this directory, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Current limitations

This is not yet a React/Next.js production application. There is no backend, CMS, authentication, appointment booking, database, analytics, or patient-data handling. The language preference is stored in the visitor's browser only. Clinic must approve all Arabic copy and service descriptions before production.

## Next engineering stage

After design approval: select the production frontend framework and hosting, define the shared CMS/API contract, then migrate the approved design system into the selected stack without changing the visual language.
