'use strict';

/**
 * Same content on every system. Run on each computer (and compare with GET /api/v1/content-status on a server):
 *
 *   node --env-file=.env scripts/contentReport.js
 *
 * Prints what students can open from db/books and db/india, a short fingerprint, and why anything is hidden:
 *   - a content file not committed (or not pushed): it exists only on this computer;
 *   - an admin's Unpublish stored in this system's database (Admin Console → Books);
 *   - a file that fails its check (it is left out on every system).
 * Two systems with the same fingerprint show exactly the same chapters and hub pages.
 * Exit code 1 when a file fails its check or content is not committed, so it can run before a push.
 */

const path = require('node:path');
const { execFileSync } = require('node:child_process');
const mongoose = require('mongoose');

const ROOT = path.join(__dirname, '..');
const CONTENT = ['db/books', 'db/india'];

function gitPending() {
  try {
    const out = execFileSync('git', ['status', '--porcelain', '--', ...CONTENT], { cwd: ROOT, encoding: 'utf8' });
    return out.split('\n').filter(Boolean).filter((l) => !/\/drafts\//.test(l));
  } catch {
    return null; // not a git checkout
  }
}

async function main() {
  let db = 'not connected: admin Publish/Unpublish decisions not applied';
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
      const n = await require('../src/services/bookAdmin.service').refreshStates();
      db = `${mongoose.connection.db.databaseName} (${n} admin decision(s))`;
    } catch (e) {
      db = `not reachable (${e.message})`;
    }
  }
  const { contentStatus } = require('../src/services/contentStatus.service');
  const s = contentStatus();
  let problems = 0;

  console.log(`content fingerprint: ${s.fingerprint}   database: ${db}`);
  console.log(`books: ${s.totals.bookChapters} chapter(s) shown · India hub: ${s.totals.indiaEntities} page(s) shown\n`);
  for (const b of s.books) {
    const flag = b.hidden.length || b.failingFiles.length ? '!' : ' ';
    console.log(`${flag} ${b.book.padEnd(18)} ${String(b.shown).padStart(3)} shown of ${b.files} file(s), ${b.inToc} in the contents`);
    for (const h of b.hidden) console.log(`      hidden ${h.code}: ${h.reason}`);
    for (const f of b.failingFiles) console.log(`      FAILS CHECK ${f} (hidden everywhere; node scripts/validateBooks.js)`);
    problems += b.failingFiles.length;
  }
  console.log('');
  for (const sec of s.india.sections) {
    if (!sec.valid) continue;
    console.log(`  india/${sec.section.padEnd(18)} ${String(sec.shown).padStart(3)} shown of ${sec.valid}`);
    for (const h of sec.hidden) console.log(`      hidden ${h.id}: ${h.reason}`);
  }
  for (const f of s.india.failingFiles) console.log(`  FAILS CHECK db/india/${f} (node scripts/validateIndia.js)`);
  problems += s.india.failingFiles.length;

  const pending = gitPending();
  if (pending?.length) {
    console.log(`\n${pending.length} content file(s) not committed: they show only on THIS computer until committed and pushed:`);
    for (const l of pending.slice(0, 40)) console.log(`  ${l}`);
    if (pending.length > 40) console.log(`  … ${pending.length - 40} more`);
    problems += pending.length;
  }
  if (mongoose.connection.readyState === 1) await mongoose.disconnect();
  process.exitCode = problems ? 1 : 0;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
