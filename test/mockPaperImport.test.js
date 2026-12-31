'use strict';

/**
 * Source-based mock papers (scripts/importMockPaper.js): file checks, never-guessed answers,
 * kept in-paper duplicates, refusal of the same paper twice, and how an imported paper is
 * taken: printed order, its own time, official marking, review questions without marks.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { createApp } = require('../src/app');
const { MockPaper } = require('../src/models');
const { checkPaper, answerIndex, importFile, ensureOfficialPapers } = require('../scripts/importMockPaper');
const statsBuffer = require('../src/services/questionStats.buffer');

const q = (n, extra = {}) => ({ n, stem_en: `Question number ${n} about rivers?`, options: ['Ganga', 'Yamuna', 'Teesta', 'Damodar'], answer: 'A', ...extra });
const paper = (extra = {}) => ({
  import_key: 'wbp-constable-test-set-01',
  title: 'WBP Constable Mock · Set 01',
  exam: 'WBP_CONSTABLE',
  source: { name: 'Test Coaching', url: 'https://example.test/set-01', published_at: '2026-10-01', licence: 'personal' },
  expected_questions: 4,
  time_limit_min: 60,
  marking: { positive: 1, negative: 0.25 },
  difficulty: 'moderate',
  questions: [q(1), q(2, { answer: 'c' }), q(3, { answer: null }), q(4, { section: 'GK' })],
  ...extra,
});
const FILE = 'wbp-constable-test-set-01.json';

test('answers: letters, brackets and indexes; nothing outside the options', () => {
  assert.equal(answerIndex('B', 4), 1);
  assert.equal(answerIndex('(d)', 4), 3);
  assert.equal(answerIndex(2, 4), 2);
  assert.equal(answerIndex(null, 4), null);
  assert.throws(() => answerIndex('E', 4));
  assert.throws(() => answerIndex('BC', 4));
});

test('checks: a missing answer is marked for review, never guessed; metadata is required', () => {
  const { doc, errors, warnings } = checkPaper(paper(), FILE);
  assert.deepEqual(errors, []);
  assert.equal(doc.questions[1].correct_index, 2);
  assert.equal(doc.questions[2].correct_index, null);
  assert.equal(doc.questions[2].needs_review, true);
  assert.match(doc.questions[2].review_note, /no answer/);
  assert.equal(doc.shuffle, false);
  assert.equal(doc.source.licence, 'personal');
  assert.ok(warnings.some((w) => /1 question\(s\) marked for review/.test(w)));

  const bad = checkPaper(paper({ source: { name: 'X' }, expected_questions: 5, time_limit_min: 0 }), FILE).errors.join('\n');
  assert.match(bad, /licence/);
  assert.match(bad, /source.url/);
  assert.match(bad, /question count 4 is not the printed 5/);
  assert.match(bad, /time_limit_min/);
  assert.match(checkPaper(paper(), 'other-name.json').errors.join(), /file name/);
  assert.match(checkPaper(paper({ questions: [q(1), q(3)] , expected_questions: 2 }), FILE).errors.join(), /numbers must run/);
  assert.match(checkPaper(paper({ questions: [q(1, { stem_bn: 'This is English' })], expected_questions: 1 }), FILE).errors.join(), /stem_bn is not Bengali/);
  assert.match(checkPaper(paper({ questions: [q(1, { needs_review: true })], expected_questions: 1 }), FILE).errors.join(), /review_note/);
});

test('checks: a question repeated inside the paper is kept, with a warning only', () => {
  const { doc, errors, warnings } = checkPaper(paper({ questions: [q(1), q(2, { stem_en: 'Question number 1 about rivers?' })], expected_questions: 2 }), FILE);
  assert.deepEqual(errors, []);
  assert.equal(doc.questions.length, 2);
  assert.ok(warnings.some((w) => /Q2 repeats Q1 \(kept\)/.test(w)));
});

/* ------------------------------------------------------------- database */

let mongod;
let server;
let base;
let dir;

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri());
  await MockPaper.syncIndexes();
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mock-import-'));
});

test.after(async () => {
  statsBuffer._reset?.();
  await new Promise((r) => server.close(r));
  await mongoose.disconnect();
  await mongod.stop();
  fs.rmSync(dir, { recursive: true, force: true });
});

const write = (name, body) => {
  const f = path.join(dir, `${name}.json`);
  fs.writeFileSync(f, JSON.stringify(body));
  return f;
};
const quiet = async (fn) => {
  const log = console.log;
  console.log = () => {};
  try { return await fn(); } finally { console.log = log; }
};
async function api(method, url, body, user = 'student1') {
  const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json', 'x-user-id': user }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
}

test('import + publish; the same paper from another source is refused; re-import updates', async () => {
  const f = write('wbp-constable-test-set-01', paper());
  assert.equal(await quiet(() => importFile(f, { publish: true })), 'created');
  const stored = await MockPaper.findOne({ import_key: 'wbp-constable-test-set-01' }).lean();
  assert.equal(stored.status, 'PUBLISHED');
  assert.equal(stored.created_by, 'import');

  // Same questions under another name and source: refused, not copied.
  const copy = write('wbp-constable-other-site-01', paper({ import_key: 'wbp-constable-other-site-01', source: { name: 'Other', url: 'https://other.test', licence: 'personal' } }));
  assert.equal(await quiet(() => importFile(copy, {})), 'duplicate');
  assert.equal(await MockPaper.countDocuments(), 1);

  // Re-running the same file updates the paper in place.
  assert.equal(await quiet(() => importFile(f, {})), 'updated');
  assert.equal(await MockPaper.countDocuments(), 1);
  assert.equal((await MockPaper.findOne().lean()).status, 'PUBLISHED');
});

test('taking an imported paper: metadata, printed order, own time, +1/−0.25, review question unscored', async () => {
  const list = await api('GET', '/mock-papers');
  assert.equal(list.status, 200);
  const card = list.body.data.papers[0];
  assert.equal(card.exam, 'WBP_CONSTABLE');
  assert.equal(card.timeLimitMin, 60);
  assert.deepEqual(card.marking, { positive: 1, negative: 0.25 });
  assert.equal(card.totalMarks, 3);
  assert.equal(card.reviewCount, 1);
  assert.equal(card.source.name, 'Test Coaching');
  assert.equal(card.source.licence, 'personal');
  assert.equal(card.source.url, 'https://example.test/set-01');

  const started = await api('POST', `/mock-papers/${card.id}/attempts`);
  assert.equal(started.status, 201, JSON.stringify(started.body));
  assert.deepEqual(started.body.data.attempt.order, [0, 1, 2, 3]);
  assert.equal(started.body.data.attempt.timeLimitMin, 60);

  // Q1 right (+1), Q2 wrong (−0.25), Q3 under review (0 either way), Q4 skipped.
  const answers = [{ questionIndex: 0, selected: 0 }, { questionIndex: 1, selected: 0 }, { questionIndex: 2, selected: 1 }];
  const res = await api('POST', `/mock-papers/attempts/${started.body.data.attempt.id}/submit`, { answers });
  assert.equal(res.status, 200, JSON.stringify(res.body));
  assert.equal(res.body.data.attempt.score, 0.75);
  assert.equal(res.body.data.attempt.total, 3);
  const review = res.body.data.review;
  assert.equal(review[2].scored, false);
  assert.match(review[2].reviewNote, /no answer/);
  assert.equal(review[3].section, 'GK');
});

test('official papers load by themselves once; admin unpublish and unchanged files are respected', async () => {
  const first = await quiet(() => ensureOfficialPapers());
  assert.ok(first.created >= 2, JSON.stringify(first));
  assert.equal(first.error, undefined);
  const papers = await MockPaper.find({ exam: 'WBSETCL_OE' }).lean();
  assert.equal(papers.length, 2);
  for (const p of papers) {
    assert.equal(p.status, 'PUBLISHED');
    assert.equal(p.questions.length, 100);
    assert.equal(p.source.licence, 'official');
    assert.match(p.source.url, /^https:\/\/www\.wbsetcl\.in\//);
    assert.equal(p.questions.filter((x) => x.figure).length, 4);
    // Cancelled questions have no answer and say so; nothing is guessed.
    for (const x of p.questions.filter((y) => y.correct_index === null)) assert.match(x.review_note, /Cancelled/);
  }
  // KP Final stays a draft decision: it is official but not marked auto_publish.
  assert.equal(await MockPaper.countDocuments({ exam: 'KP_CONSTABLE' }), 0);
  assert.deepEqual(await quiet(() => ensureOfficialPapers()), { skipped: true });

  // Bengali options, picture and notice reach the student; the answer does not.
  const list = await api('GET', '/mock-papers');
  const card = list.body.data.papers.find((p) => /Shift 1/.test(p.title));
  assert.match(card.notice.en, /2026/);
  const started = await api('POST', `/mock-papers/${card.id}/attempts`);
  const q10 = started.body.data.questions[9];
  assert.equal(q10.figure, '/papers/wbsetcl-oe-2023/s1-q10.png');
  assert.equal(q10.optionsBn.length, 4);
  assert.equal(q10.correctIndex, undefined);

  // An admin hides one; a later file change updates it without publishing it again.
  await MockPaper.updateOne({ _id: papers[0]._id }, { $set: { status: 'DRAFT' } });
  await mongoose.connection.db.collection('seed_state').deleteOne({ _id: 'mock_papers' });
  const again = await quiet(() => ensureOfficialPapers());
  assert.equal(again.updated + (again.created || 0), first.created);
  assert.equal((await MockPaper.findById(papers[0]._id).lean()).status, 'DRAFT');
});

test('WBSEDCL 2021: six official sessions with their own pictures; dropped questions carry no marks', async () => {
  const papers = await MockPaper.find({ exam: 'WBSEDCL_OE' }).lean();
  assert.equal(papers.length, 6);
  const pictures = path.join(__dirname, '../../frontend/public');
  for (const p of papers) {
    assert.equal(p.status, 'PUBLISHED');
    assert.match(p.source.url, /^https:\/\/www\.wbsedcl\.in\//);
    assert.deepEqual([p.questions.length, p.time_limit_min, p.marking.negative], [85, 90, 0.33]);
    assert.deepEqual(['General Awareness', 'Reasoning', 'Quantitative Aptitude', 'General English', 'Data Interpretation', 'MS Office'].map((s) => p.questions.filter((x) => x.section === s).length), [10, 10, 20, 20, 5, 20]);
    assert.match(p.notice.en, /not of WBSETCL/, 'the student is told whose paper it is');
    for (const x of p.questions) {
      assert.ok(x.stem_en && x.stem_bn && x.explanation_en && x.explanation_bn, `${p.title} Q${x.n}`);
      if (x.correct_index === null) assert.match(x.review_note, /dropped/);
      if (x.figure && fs.existsSync(pictures)) assert.ok(fs.existsSync(path.join(pictures, x.figure)), x.figure);
    }
  }
  assert.equal(papers.flatMap((p) => p.questions).filter((x) => x.needs_review).length, 10);
});

test('the list of real papers is open to everyone, in order, without questions or answers', async () => {
  const res = await fetch(`${base}/mock-papers/official?exams=WBSETCL_OE,WBSEDCL_OE`);
  const { papers } = (await res.json()).data;
  assert.equal(res.status, 200);
  // Newest year first; inside a year, by day and session. Drafts stay hidden.
  assert.deepEqual(papers.filter((p) => p.exam === 'WBSEDCL_OE').map((p) => `${String(p.heldOn).slice(0, 10)} ${p.sitting}`), ['2021-09-08 Session 1', '2021-09-08 Session 2', '2021-09-08 Session 3', '2021-09-09 Session 1', '2021-09-09 Session 2', '2021-09-09 Session 3']);
  const oe = papers.filter((p) => p.exam === 'WBSETCL_OE');
  assert.deepEqual([oe.length, papers[0].exam, oe[0].questionCount], [1, 'WBSETCL_OE', 100]);
  assert.equal(papers[0].questions, undefined);
  assert.deepEqual(papers[0].myAttempts, { count: 0, bestScore: null });
  assert.equal(papers.find((p) => p.exam === 'WBSEDCL_OE').totalMarks, 83, 'two dropped questions');

  // A signed-in student sees their own attempts; a wrong query is refused.
  await api('POST', `/mock-papers/${papers[0].id}/attempts`, null, 'opener');
  const mine = (await api('GET', '/mock-papers/official?exams=WBSETCL_OE', null, 'opener')).body.data.papers[0];
  assert.equal(mine.myAttempts.count, 1);
  assert.equal((await api('GET', '/mock-papers/official?exams=<x>')).status, 400);
  assert.equal((await fetch(`${base}/mock-papers`)).status, 401, 'the full list still needs a login');
});

test('checks: Bengali options must match one to one; pictures only from /papers', () => {
  const bad = checkPaper(paper({ questions: [q(1, { options_bn: ['ক'], figure: 'https://x.test/a.png' })], expected_questions: 1 }), FILE).errors.join();
  assert.match(bad, /options_bn/);
  assert.match(bad, /figure/);
});

test('--unpublish-licence style hide: personal papers can be hidden in one step', async () => {
  await MockPaper.updateMany({ 'source.licence': 'personal', status: 'PUBLISHED' }, { $set: { status: 'DRAFT' } });
  const list = await api('GET', '/mock-papers');
  assert.ok(list.body.data.papers.every((p) => p.source.licence !== 'personal'));
});
