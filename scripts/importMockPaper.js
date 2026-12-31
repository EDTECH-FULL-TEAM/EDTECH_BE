'use strict';

/**
 * Imports source-based mock papers into /mocks (the mock_papers collection) from the JSON
 * files under db/mock_papers/<exam>/<import_key>.json. Re-runnable: a file updates its own
 * paper (matched by import_key) while nobody has attempted it.
 *
 *   node --env-file=.env scripts/importMockPaper.js db/mock_papers            check + import all (drafts)
 *   node --env-file=.env scripts/importMockPaper.js <file|dir> --publish      import and publish
 *   node --env-file=.env scripts/importMockPaper.js <file|dir> --dry-run      checks only, nothing written
 *   node --env-file=.env scripts/importMockPaper.js --unpublish-licence personal
 *        hide every third-party (personal-use) paper, e.g. before the site is ever made public
 *
 * Content rules (db/mock_papers/README.md):
 *  - Questions, options, answers and explanations are copied from the source as printed.
 *    Nothing is invented. A question whose answer the source does not give (or gives wrongly)
 *    is imported with needs_review and carries no marks until checked; it is never guessed.
 *  - Duplicate questions inside one paper are kept (real papers repeat); they only warn.
 *  - The same paper is stored once: an identical or mostly identical paper already imported
 *    from another source is refused (record the other source under source.also_at instead).
 *  - Every paper names its source (name, link, licence).
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { MockPaper, MockPaperAttempt } = require('../src/models');
const service = require('../src/services/mockPapers.service');

const BENGALI = /[ঀ-৿]/g;
const LETTERS = 'ABCDE';
// Two papers sharing at least this share of question stems are the same paper.
const SAME_PAPER_OVERLAP = 0.8;

const norm = (s) => (s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const stemKey = (q) => norm(`${q.stem_en || ''} ${q.stem_bn || ''}`);
const bengaliShare = (s) => {
  const letters = (s || '').replace(/[^\p{L}]/gu, '');
  return letters ? ((s.match(BENGALI) || []).length / letters.length) : 0;
};

function fingerprintOf(questions) {
  const h = crypto.createHash('sha1');
  for (const q of questions) h.update(`${stemKey(q)}|${q.options.map(norm).join('|')}\n`);
  return h.digest('hex');
}

/** "B", "b", "(b)", 1 -> index; null/"" -> null. Throws on anything else. */
function answerIndex(answer, optionCount) {
  if (answer === null || answer === undefined || answer === '') return null;
  if (Number.isInteger(answer)) return answer;
  const letter = String(answer).replace(/[()\s.]/g, '').toUpperCase();
  const i = LETTERS.indexOf(letter);
  if (letter.length !== 1 || i < 0 || i >= optionCount) throw new Error(`answer "${answer}" is not one of the options`);
  return i;
}

/**
 * Checks one paper file. Returns { doc, errors, warnings }; errors stop the import.
 */
function checkPaper(raw, file) {
  const errors = [];
  const warnings = [];
  const req = (cond, msg) => { if (!cond) errors.push(msg); };

  req(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(raw.import_key || ''), 'import_key: lowercase-with-dashes required');
  req(path.basename(file, '.json') === raw.import_key, `file name must be ${raw.import_key}.json`);
  req(raw.title && raw.title.trim(), 'title required');
  req(raw.exam && /^[A-Z0-9_]+$/.test(raw.exam), 'exam: an exam code like WBPSC_CLERKSHIP');
  const src = raw.source || {};
  req(src.name, 'source.name required');
  req(['personal', 'official', 'own'].includes(src.licence), 'source.licence: personal | official | own');
  if (src.licence !== 'own') req(src.url || src.file_url, 'source.url or source.file_url required');
  if (src.published_at && Number.isNaN(Date.parse(src.published_at))) errors.push('source.published_at is not a date');
  req(Number.isInteger(raw.time_limit_min) && raw.time_limit_min > 0, 'time_limit_min: whole minutes');
  if (raw.held_on != null) req(/^\d{4}-\d{2}-\d{2}$/.test(raw.held_on) && !Number.isNaN(Date.parse(raw.held_on)), 'held_on: YYYY-MM-DD');
  if (raw.notice) req(raw.notice.en && raw.notice.bn, 'notice needs both en and bn');
  const marking = raw.marking || {};
  req(typeof marking.positive === 'number' && marking.positive > 0, 'marking.positive required');
  req(typeof marking.negative === 'number' && marking.negative >= 0, 'marking.negative required (0 if none)');
  if (raw.difficulty != null) req(['easy', 'moderate', 'hard'].includes(raw.difficulty), 'difficulty: easy | moderate | hard');
  const list = Array.isArray(raw.questions) ? raw.questions : [];
  req(list.length > 0, 'questions required');
  if (raw.expected_questions != null) {
    req(list.length === raw.expected_questions, `question count ${list.length} is not the printed ${raw.expected_questions}`);
  } else warnings.push('expected_questions not given: count not checked against the source');

  const questions = [];
  list.forEach((q, i) => {
    const at = `Q${q.n ?? i + 1}`;
    if (q.n !== i + 1) errors.push(`${at}: numbers must run 1, 2, 3… (found ${q.n} at position ${i + 1})`);
    const options = (q.options || []).map((o) => String(o).trim());
    if (options.length < 2 || options.length > 5 || options.some((o) => !o)) errors.push(`${at}: 2–5 non-empty options needed`);
    if (new Set(options.map(norm)).size !== options.length) warnings.push(`${at}: two options read the same`);
    const stemEn = q.stem_en?.trim() || null;
    const stemBn = q.stem_bn?.trim() || null;
    if (!stemEn && !stemBn) errors.push(`${at}: no question text`);
    // Bengali stems often carry English words (codes, names, statements), so 20% Bengali letters is enough.
    if (stemBn && bengaliShare(stemBn) < 0.2) errors.push(`${at}: stem_bn is not Bengali text`);
    if (stemEn && bengaliShare(stemEn) > 0.3) errors.push(`${at}: stem_en is mostly Bengali (put it in stem_bn)`);
    const optionsBn = q.options_bn ? q.options_bn.map((o) => String(o).trim()) : null;
    if (optionsBn && (optionsBn.length !== options.length || optionsBn.some((o) => !o))) errors.push(`${at}: options_bn must match the options one to one`);
    if (q.figure && !/^\/papers\/[a-z0-9/_-]+\.png$/.test(q.figure)) errors.push(`${at}: figure must be a /papers/….png path`);
    let correct = null;
    try { correct = answerIndex(q.answer, options.length); } catch (e) { errors.push(`${at}: ${e.message}`); }
    let needsReview = q.needs_review === true;
    let note = q.review_note || null;
    if (correct === null) {
      needsReview = true;
      note ||= 'The source gives no answer for this question.';
    }
    if (needsReview && !note) errors.push(`${at}: needs_review needs a review_note saying why`);
    questions.push({
      n: i + 1,
      stem_en: stemEn,
      stem_bn: stemBn,
      options,
      ...(optionsBn && { options_bn: optionsBn }),
      figure: q.figure || null,
      correct_index: correct,
      explanation_en: q.explanation_en?.trim() || null,
      explanation_bn: q.explanation_bn?.trim() || null,
      warnings: [],
      section: q.section?.trim() || null,
      needs_review: needsReview,
      review_note: note,
    });
  });

  // Inside one paper a repeated question is kept; it is only reported.
  const seen = new Map();
  for (const q of questions) {
    const k = stemKey(q);
    if (seen.has(k)) warnings.push(`Q${q.n} repeats Q${seen.get(k)} (kept)`);
    else seen.set(k, q.n);
  }
  const review = questions.filter((q) => q.needs_review).length;
  if (review) warnings.push(`${review} question(s) marked for review: no marks until checked`);

  const stored = service.recomputeWarnings(questions);
  return {
    errors,
    warnings,
    doc: {
      import_key: raw.import_key,
      title: raw.title?.trim(),
      source_label: src.name,
      subject: raw.subject || 'mixed',
      language: service.deriveLanguage(stored),
      exam: raw.exam,
      held_on: raw.held_on ? new Date(raw.held_on) : null,
      sitting: raw.sitting?.trim() || null,
      source: {
        name: src.name,
        url: src.url || null,
        file_url: src.file_url || null,
        published_at: src.published_at ? new Date(src.published_at) : null,
        licence: src.licence,
        also_at: src.also_at || [],
        note: src.note || null,
      },
      notice: raw.notice || null,
      time_limit_min: raw.time_limit_min,
      marking: { positive: marking.positive, negative: marking.negative },
      difficulty: raw.difficulty ?? null,
      topics: raw.topics || [],
      shuffle: false,
      questions: stored,
      unparsed: [],
      fingerprint: fingerprintOf(stored),
    },
  };
}

/** Another stored paper that is the same paper (identical, or most stems shared). */
async function samePaper(doc) {
  const others = await MockPaper.find({ import_key: { $ne: doc.import_key } }).select('title import_key fingerprint source.name questions.stem_en questions.stem_bn').lean();
  const mine = new Set(doc.questions.map(stemKey));
  for (const o of others) {
    if (o.fingerprint === doc.fingerprint) return { paper: o, overlap: 1 };
    const theirs = (o.questions || []).map(stemKey);
    const shared = theirs.filter((k) => mine.has(k)).length;
    const overlap = shared / Math.max(1, Math.min(mine.size, theirs.length));
    if (overlap >= SAME_PAPER_OVERLAP) return { paper: o, overlap };
  }
  return null;
}

function filesIn(target) {
  const st = fs.statSync(target);
  if (st.isFile()) return [target];
  return fs.readdirSync(target, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(target, e.name);
    if (e.isDirectory()) return filesIn(p);
    return e.name.endsWith('.json') ? [p] : [];
  });
}

async function importFile(file, { publish, dryRun }) {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { doc, errors, warnings } = checkPaper(raw, file);
  const label = path.relative(process.cwd(), file);
  for (const w of warnings) console.log(`  warn  ${label}: ${w}`);
  if (errors.length) {
    for (const e of errors) console.log(`  ERROR ${label}: ${e}`);
    return 'error';
  }
  const dup = await samePaper(doc);
  if (dup) {
    console.log(`  ERROR ${label}: same paper as "${dup.paper.title}" (${dup.paper.import_key ?? 'pasted'}, ${Math.round(dup.overlap * 100)}% of questions). Add this source to that paper's source.also_at instead.`);
    return 'duplicate';
  }
  if (dryRun) {
    console.log(`  ok    ${label}: ${doc.questions.length} questions, checks passed (dry run)`);
    return 'ok';
  }

  let paper = await MockPaper.findOne({ import_key: doc.import_key });
  if (paper) {
    if (paper.fingerprint !== doc.fingerprint && await MockPaperAttempt.exists({ paper_id: paper._id })) {
      console.log(`  ERROR ${label}: already attempted; changing its questions would break those results. Use a new import_key.`);
      return 'error';
    }
    const wasPublished = paper.status === 'PUBLISHED';
    paper.set({ ...doc, status: 'DRAFT' });
    await paper.save();
    if (wasPublished || publish) await service.publishPaper(paper._id);
    console.log(`  upd   ${label}: ${doc.questions.length} questions${wasPublished || publish ? ' (published)' : ' (draft)'}`);
    return 'updated';
  }
  paper = await MockPaper.create({ ...doc, status: 'DRAFT', created_by: 'import' });
  if (publish) await service.publishPaper(paper._id);
  console.log(`  new   ${label}: ${doc.questions.length} questions${publish ? ' (published)' : ' (draft)'}`);
  return 'created';
}

const PAPERS_DIR = path.join(__dirname, '../db/mock_papers');

/**
 * Papers the server loads itself on start, so production has them too: official exam papers
 * whose file says `"auto_publish": true`. A new paper is published once; later the file only
 * updates it, so an admin who unpublishes a paper keeps it that way. Skipped when no file changed.
 */
async function ensureOfficialPapers({ state = mongoose.connection.db.collection('seed_state') } = {}) {
  const files = filesIn(PAPERS_DIR).sort().filter((f) => {
    const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
    return raw.auto_publish === true && raw.source?.licence === 'official';
  });
  const h = crypto.createHash('sha1');
  for (const f of files) h.update(path.basename(f)).update(fs.readFileSync(f));
  const fingerprint = h.digest('hex');
  if ((await state.findOne({ _id: 'mock_papers' }))?.fingerprint === fingerprint) return { skipped: true };
  const tally = {};
  for (const f of files) {
    const known = await MockPaper.exists({ import_key: path.basename(f, '.json') });
    const r = await importFile(f, { publish: !known, dryRun: false });
    tally[r] = (tally[r] || 0) + 1;
  }
  // A refused file is tried again on the next start.
  if (!tally.error && !tally.duplicate) await state.updateOne({ _id: 'mock_papers' }, { $set: { fingerprint, at: new Date() } }, { upsert: true });
  return { files: files.length, ...tally };
}

async function main(argv = process.argv.slice(2)) {
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    await MockPaper.syncIndexes();
    const li = argv.indexOf('--unpublish-licence');
    if (li >= 0) {
      const r = await MockPaper.updateMany({ 'source.licence': argv[li + 1], status: 'PUBLISHED' }, { $set: { status: 'DRAFT' } });
      console.log(`Unpublished ${r.modifiedCount} ${argv[li + 1]} paper(s).`);
      return;
    }
    const targets = argv.filter((a) => !a.startsWith('--'));
    const files = targets.flatMap(filesIn).sort();
    const tally = {};
    for (const f of files) {
      const r = await importFile(f, { publish: argv.includes('--publish'), dryRun: argv.includes('--dry-run') });
      tally[r] = (tally[r] || 0) + 1;
    }
    console.log(`${files.length} file(s):`, tally);
    if (tally.error || tally.duplicate) process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });

module.exports = { checkPaper, answerIndex, fingerprintOf, samePaper, importFile, ensureOfficialPapers };
