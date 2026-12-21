# Healexia Control Center — Preview Review Checklist

**Branch:** `feature/control-center-all-pages-preview`  
**Pull request:** [Draft PR #6](https://github.com/oodi911/Healexia-Clinic/pull/6)  
**Preview:** [Open the branch deployment](https://healexia-control-center-git-feature-con-f18493-spirit26867-8535.vercel.app)

## What is included in this preview

- Six department workspaces and 36 dedicated module pages.
- Arabic RTL and English LTR interface states.
- Responsive desktop, tablet and mobile navigation/layout rules.
- Module-specific page structures, preview tables, sample rows and guidance.
- Department and module table text search and status filtering.
- CSV export of currently visible sample rows, with spreadsheet formula-prefix protection.
- Bilingual CMS page/homepage draft editor with live preview and session-only state.
- Keyboard-aware dialogs, focus restoration, Escape/backdrop dismissal and skip-to-content navigation.
- Explicit preview-only labels and sensitive-data warnings.

## Review checklist

### Global shell
- [ ] Switch Arabic ↔ English; confirm direction, sidebar placement and text alignment.
- [ ] Navigate Overview → each department → individual modules → back to department.
- [ ] Use global search with Arabic and English module names and descriptions.
- [ ] Open/close the mobile sidebar using its button, backdrop and Escape.
- [ ] Use keyboard Tab/Shift+Tab and Escape in dialogs.

### Department and module workspaces
- [ ] Open all six department landing pages.
- [ ] Open the 36 modules from the sidebar and quick-access areas.
- [ ] Search within department and module tables.
- [ ] Filter tables by status and confirm the visible-row count updates.
- [ ] Export filtered rows and verify that only visible sample rows are included.
- [ ] Confirm an empty filter result does not produce an empty CSV download.

### Website CMS preview
- [ ] Edit Arabic and English title/description fields.
- [ ] Confirm the live preview changes as fields are edited.
- [ ] Save a draft and confirm the interface clearly says the save is session-only.
- [ ] Confirm the publish/review action does not publish to the public Website.

### Safety and data integrity
- [ ] Confirm patient and appointment add actions remain blocked.
- [ ] Confirm finance, payroll, HR, security and access-control areas remain marked as preview-only.
- [ ] Confirm sample activity is explicitly labelled as demo activity.
- [ ] Do not enter real patient, employee, payment, identity or clinical information.

## Known limitations — intentionally not represented as complete

- No production authentication, administrator bootstrap, MFA, server-side RBAC or session management.
- No API, database, migrations, real patient/appointment records or live finance/HR records.
- No real booking availability, double-booking protection, payment processing or notifications.
- No live CMS persistence, revision history, approval service, media storage or publishing connection.
- No live analytics, integrations, backup service, monitoring or audit log.
- Demo rows, module-level preview figures and activity entries are fictional interface examples only.
- Drafts in the CMS preview live only in the current page session and are not a durable content store.

## Repeatable source-level check

From the repository root, run:

```bash
node scripts/qa-control-center.mjs
```

This dependency-free check parses the frontend JavaScript and verifies the 36-module catalogue, module configuration coverage, filtering/export safeguards, bilingual layout hooks and key accessibility/safety markers.

## Verification performed for this pass

- JavaScript parsed with the JavaScript engine after the final code changes.
- Static checks confirmed module blueprints, module workspace copy, and panel copy coverage for all 36 module IDs.
- Static checks confirmed department/module table filtering hooks, filtered CSV export, formula-prefix guard, LTR layout overrides, mobile navigation state, skip link, and reduced-motion CSS.
- These are source-level checks, not a browser-driven end-to-end test. A full visual, assistive-technology, cross-browser and mobile-device QA pass is still required before operational use.
