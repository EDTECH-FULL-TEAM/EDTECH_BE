'use strict';

/**
 * Checks the India Knowledge Hub files (db/india/) and prints every problem; exit code 1 when there is one.
 *
 *   node scripts/validateIndia.js              all sections
 *   node scripts/validateIndia.js rivers       one section (other sections' problems are not shown)
 *
 * Also lists GK fact codes in `links.facts` that are not in db/gk/*.jsonl. Format: db/india/README.md.
 */

const fs = require('node:fs');
const path = require('node:path');
const { loadHub, isPublished } = require('../src/services/india');

const only = process.argv[2] || null;
const hub = loadHub({ fresh: true });
if (only && !hub.sections.some((s) => s.id === only)) {
  console.error(`unknown section ${only}; sections: ${hub.sections.map((s) => s.id).join(', ')}`);
  process.exit(1);
}

const gkDir = path.join(__dirname, '../db/gk');
const factCodes = new Set();
for (const f of fs.readdirSync(gkDir).filter((x) => x.endsWith('.jsonl'))) {
  for (const line of fs.readFileSync(path.join(gkDir, f), 'utf8').split('\n')) {
    const m = /"code"\s*:\s*"(GK-[A-Z]{2,4}-\d{3})"/.exec(line);
    if (m) factCodes.add(m[1]);
  }
}

let problems = 0;
for (const { file, errors } of hub.errors) {
  if (only && !file.startsWith(`${only}/`) && !['sections.js', 'names.json'].includes(file)) continue;
  problems += errors.length;
  for (const e of errors) console.log(`${file}  ${e.code}  ${e.field}  ${e.message}`);
}
for (const section of hub.sections) {
  if (only && section.id !== only) continue;
  const list = [...hub.entities.get(section.id).values()];
  for (const e of list) {
    for (const code of e.links?.facts || []) {
      if (!factCodes.has(code)) {
        problems += 1;
        console.log(`${section.id}/${e.id}.json  FACT_MISSING  links.facts  ${code} is not in db/gk`);
      }
    }
  }
  if (list.length) console.log(`${section.id}: ${list.length} valid (${list.filter(isPublished).length} published)`);
}
console.log(problems ? `${problems} problem(s)` : 'no problems');
process.exit(problems ? 1 : 0);
