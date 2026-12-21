#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFile(path.join(root, name), "utf8");

const [app, css, html, demo] = await Promise.all([
  read("Dashboard/Frontend/app.js"),
  read("Dashboard/Frontend/styles.css"),
  read("Dashboard/Frontend/index.html"),
  read("Dashboard/Frontend/demo-mvp.js"),
]);

// Parse the frontend script without executing browser-dependent initialization.
new Function(app);
new Function(demo);

const departmentStart = app.indexOf("const departments = [");
const departmentEnd = app.indexOf("\n];\nlet language", departmentStart);
assert.ok(departmentStart >= 0 && departmentEnd > departmentStart, "Department catalogue must exist");
const departmentSource = app.slice(departmentStart, departmentEnd);
const moduleIds = [...departmentSource.matchAll(
  /\["([A-Za-z][A-Za-z0-9]*)","[^"]*","[^"]*","[^"]*","[^"]*","[^"]*"\]/g,
)].map((match) => match[1]);

function objectKeys(name) {
  const declaration = new RegExp(`const ${name}\\s*=\\s*\\{`);
  const match = declaration.exec(app);
  assert.ok(match, `Missing ${name} declaration`);
  const start = match.index + match[0].length;
  const end = app.indexOf("\n};", start);
  assert.ok(end > start, `Could not read ${name}`);
  return [...app.slice(start, end).matchAll(/^\s*([A-Za-z][A-Za-z0-9]*):/gm)]
    .map((entry) => entry[1]);
}

assert.equal(moduleIds.length, 36, "Expected exactly 36 modules");
assert.equal(new Set(moduleIds).size, 36, "Module IDs must be unique");

for (const catalogue of ["moduleBlueprints", "moduleWorkspaceDetails", "modulePanelCopy"]) {
  const keys = objectKeys(catalogue);
  const missing = moduleIds.filter((id) => !keys.includes(id));
  assert.deepEqual(missing, [], `${catalogue} is missing module definitions`);
}

const checks = [
  ["department table filtering", app.includes('closest(".table-panel")')],
  ["status filtering", app.includes("data-table-status-filter")],
  ["filtered CSV export", app.includes('tbody tr:not([hidden])')],
  ["CSV formula-prefix protection", app.includes(String.raw`/^[\s\u0000-\u001f]*[=+@]/`)],
  ["patient/appointment preview guard", app.includes('activeModule==="patients"||activeModule==="appointments"')],
  ["demo activity labelling", app.includes("نشاط تجريبي: ")],
  ["accessible mobile navigation", html.includes('aria-controls="sidebar"') && app.includes('setAttribute("aria-expanded",String(open))')],
  ["skip-to-content link", html.includes('class="skip-link"')],
  ["accessible modal description", html.includes('aria-describedby="modalDescription"')],
  ["English desktop sidebar placement", css.includes('html[dir="ltr"] .sidebar{right:auto;left:12px}')],
  ["responsive layout", css.includes("@media(max-width:680px)")],
  ["reduced-motion support", css.includes("prefers-reduced-motion:reduce")],
  ["demo pagination uses defined page state", demo.includes("'+pageNo+' / '+pages+") && !demo.includes("'+page+' / '+pages+")],
  ["demo view changes reset table filters", demo.includes("renderedActive!==active") && demo.includes('q="";filter="";pageNo=1')],
  ["demo dates use local calendar fields", demo.includes("d.getFullYear()") && demo.includes("d.getMonth()+1")],
];

for (const [name, passed] of checks) {
  assert.ok(passed, `Failed check: ${name}`);
}

console.log("Healexia Control Center static QA: PASS");
console.log(`Verified ${moduleIds.length} unique modules and ${checks.length} interface/safety checks, including Demo MVP syntax and regression checks.`);
console.log("Note: this is source-level QA, not browser or end-to-end testing.");
