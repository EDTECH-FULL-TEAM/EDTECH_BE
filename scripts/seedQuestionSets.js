'use strict';

/**
 * Loads the question sets written for this site (db/question_sets/<subject>/<topic>.json,
 * format in its README) into the bank. Runs by itself on server start when a file changed
 * (src/db/bootstrap.js, seedQuestionSets), in production too: the files are the committed
 * dataset, nothing is generated.
 *
 *   node scripts/seedQuestionSets.js --check                       checks the files, no database
 *   node --env-file=.env scripts/seedQuestionSets.js               loads them
 *
 * Existing questions are updated in place; admin edits, statistics and archived questions
 * are kept (syncImportedQuestion).
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { targetsFor } = require('../db/seed/targets');
const { inCatalog } = require('../src/services/taxonomy');
const { asPrinted, keepLines, withCode } = require('../src/utils/plainText');

const SETS_DIR = path.join(__dirname, '../db/question_sets');
const AUTHOR = 'question_sets';
const BENGALI = /[ঀ-৿]/;
const KEY = /^[a-z]+-\d{2,3}[a-z]?$/;
// A question or explanation never talks about its source or how it was made.
const SOURCE_TALK = /\b(ncert|textbook|according to microsoft|support\.microsoft|2023 paper)\b|পাঠ্যবই/i;

const PICTURE = /```figure\n([\s\S]*?)\n```/;
const PICTURE_OPTIONS = ['Figure A', 'Figure B', 'Figure C', 'Figure D'];
const num = (v) => typeof v === 'number' && Number.isFinite(v) && v >= -5 && v <= 105;
const pts = (list, least) => Array.isArray(list) && list.length >= least && list.every((p) => p.length === 2 && p.every(num));
const SHAPES = {
  c: (s) => num(s.x) && num(s.y) && s.r > 0,
  e: (s) => num(s.x) && num(s.y) && s.rx > 0 && s.ry > 0,
  r: (s) => num(s.x) && num(s.y) && s.w > 0 && s.h > 0,
  p: (s) => pts(s.pts, 3),
  l: (s) => pts(s.pts, 2),
  t: (s) => num(s.x) && num(s.y) && typeof s.s === 'string' && s.s,
};

/** What is wrong with a ```figure block (drawn by the site, ReasonFigure.jsx), or null. */
function pictureProblem(q) {
  const [en, bn] = [PICTURE.exec(q.q?.en ?? '')?.[1], PICTURE.exec(q.q?.bn ?? '')?.[1]];
  if (!en && !bn) return PICTURE_OPTIONS.includes(q.o?.[0]) ? 'picture answers without a picture' : null;
  if (en !== bn) return 'the two languages hold different pictures';
  let d;
  try { d = JSON.parse(en); } catch { return 'the picture is not JSON'; }
  const all = [...(d.panels ?? []), ...(d.options ?? [])];
  if (!d.panels?.length || all.some((p) => !p.ask && !(p.shapes?.length && p.shapes.every((s) => SHAPES[s.k]?.(s))))) return 'the picture has a shape that cannot be drawn';
  if (d.options) {
    if (d.options.length !== 4 || new Set(d.options.map((p) => JSON.stringify(p))).size !== 4) return 'needs 4 different answer pictures';
    if ([...q.o].sort().join() !== PICTURE_OPTIONS.join()) return 'the answers must be Figure A to Figure D';
  }
  return null;
}

const sha = (s, n) => crypto.createHash('sha1').update(s).digest('hex').slice(0, n);
const same = (s) => String(s).normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');

function setFiles(dir = SETS_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => fs.readdirSync(path.join(dir, d.name)).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, d.name, f)))
    .sort();
}

const codeOf = (k) => `WBS-${k.toUpperCase()}`;

/** One set question as a Question document. */
function toQuestion(set, q) {
  const code = codeOf(q.k);
  const bnOnly = !q.q.en;
  // A set marked `plain` is ordinary text; the generated ones already hold Markdown and math.
  // With `code` it may hold programs.
  const show = set.code ? withCode : set.plain ? asPrinted : keepLines;
  // The question stands apart from its passage.
  const ask = (s) => show(q.p ? s.replace(/\s*\n(?=[^\n]*$)/, '\n\n') : s);
  const stem = { en: ask(q.q.en ?? q.q.bn), bn: ask(q.q.bn) };
  const options = q.o.map((en, i) => ({ oid: `opt_${sha(`${code}:${i}`, 8)}`, text: { en: show(en), bn: show(q.obn?.[i] ?? en) } }));
  const correct = options[0].oid;
  // A fixed order that does not depend on the option's place in the file.
  // Picture answers stay A, B, C, D like the pictures.
  const ordered = PICTURE_OPTIONS.includes(q.o[0]) ? [...options].sort((a, b) => (a.text.en < b.text.en ? -1 : 1)) : [...options].sort((a, b) => (sha(`${code}/${a.oid}`, 12) < sha(`${code}/${b.oid}`, 12) ? -1 : 1));
  return {
    code,
    exam_targets: targetsFor(set.subject, set.topic),
    subject: set.subject,
    topic: set.topic,
    concept_tags: ['question_set', ...(bnOnly ? ['bengali_text'] : []), ...(q.p ? [`passage:${q.p}`] : [])],
    difficulty: q.d,
    expected_time_sec: q.time ?? (q.p ? 75 : 45),
    stem,
    options: ordered,
    correct_option_id: correct,
    ...(q.sub && { subtopic: q.sub }),
    ...(q.pattern && { pattern: q.pattern }),
    solution: { steps: q.steps ?? [{ en: show(q.why.en), bn: show(q.why.bn) }], ...(q.short && { shortcut: q.short }) },
    provenance: 'ORIGINAL_PRACTICE',
    ...(q.src && { source_reference: q.src }),
    status: 'PUBLISHED',
    authored_by: AUTHOR,
  };
}

/** Problems in one set file; an empty list means it may be loaded. */
function checkSet(set, file = 'set') {
  const errors = [];
  if (!inCatalog(set.subject, set.topic)) return [`${file}: ${set.subject}/${set.topic} is not in the catalogue`];
  const seen = { k: new Set(), c: new Set(), q: new Set() };
  const once = (kind, value, at) => {
    if (seen[kind].has(value)) errors.push(`${at}: repeated ${kind} "${String(value).slice(0, 60)}"`);
    seen[kind].add(value);
  };
  for (const [i, q] of (set.questions ?? []).entries()) {
    const at = `${file} ${q.k ?? `#${i + 1}`}`;
    if (!KEY.test(q.k ?? '')) errors.push(`${at}: bad key`);
    once('k', q.k, at);
    once('c', same(q.c ?? ''), at);
    if (!q.c) errors.push(`${at}: no point tested (c)`);
    if (!Number.isInteger(q.d) || q.d < 1 || q.d > 5) errors.push(`${at}: difficulty must be 1-5`);
    if (!q.q?.bn || !BENGALI.test(q.q.bn)) errors.push(`${at}: no Bengali question`);
    if (set.subject !== 'bengali' && !q.q?.en) errors.push(`${at}: no English question`);
    once('q', same(q.q?.en ?? q.q?.bn ?? ''), at);
    for (const list of [q.o, ...(q.obn ? [q.obn] : [])]) {
      if (!Array.isArray(list) || list.length !== 4 || list.some((o) => typeof o !== 'string' || !o.trim())) errors.push(`${at}: needs 4 options`);
      // Case matters: PROPER("ravi") questions differ only in capitals.
      else if (new Set(list.map((o) => o.normalize('NFC').trim())).size !== 4) errors.push(`${at}: options repeat`);
    }
    const why = q.steps ?? [q.why];
    if (!why.length || why.some((s) => !s?.en || !s?.bn)) errors.push(`${at}: needs an explanation in both languages`);
    if (SOURCE_TALK.test(JSON.stringify([q.q, why]))) errors.push(`${at}: talks about its source`);
    const picture = pictureProblem(q);
    if (picture) errors.push(`${at}: ${picture}`);
    if (q.src && !/^https?:\/\//.test(q.src)) errors.push(`${at}: src must be a web link`);
  }
  return errors;
}

const readSet = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

function setsFingerprint(files = setFiles()) {
  const h = crypto.createHash('sha1');
  for (const f of files) h.update(path.basename(f)).update(fs.readFileSync(f));
  return h.digest('hex');
}

/** Loads every set; a file with an error is reported and skipped as a whole. */
async function ensureQuestionSets({ files = setFiles(), log = console.warn } = {}) {
  const { Question } = require('../src/models');
  const { syncImportedQuestion } = require('../src/db/seedData');
  const t = { files: files.length, inserted: 0, updated: 0, skipped: 0, protected: 0, archived: 0, invalid: 0 };
  for (const file of files) {
    const name = path.relative(SETS_DIR, file);
    const set = readSet(file);
    const errors = checkSet(set, name);
    if (errors.length) {
      t.invalid += 1;
      errors.slice(0, 5).forEach((e) => log(`question set: ${e}`));
      continue;
    }
    for (const q of set.questions) {
      if (q.off) {
        const r = await Question.updateOne({ code: codeOf(q.k), status: 'PUBLISHED' }, { $set: { status: 'ARCHIVED', retired_reason: 'Taken out of its question set' } });
        t.archived += r.modifiedCount;
      } else {
        t[await syncImportedQuestion(toQuestion(set, q))] += 1;
      }
    }
  }
  return t;
}

module.exports = { SETS_DIR, setFiles, readSet, checkSet, toQuestion, codeOf, setsFingerprint, ensureQuestionSets };

if (require.main === module) {
  (async () => {
    const files = setFiles();
    if (process.argv.includes('--check')) {
      let bad = 0;
      for (const f of files) {
        const set = readSet(f);
        const errors = checkSet(set, path.basename(f));
        bad += errors.length;
        errors.forEach((e) => console.log(e));
        const byLevel = [1, 2, 3, 4, 5].map((d) => set.questions.filter((q) => q.d === d).length).join('/');
        console.log(`${path.basename(f)}: ${set.questions.length} questions, difficulty ${byLevel}`);
      }
      process.exitCode = bad ? 1 : 0;
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(await ensureQuestionSets({ files }));
    await mongoose.disconnect();
  })().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
