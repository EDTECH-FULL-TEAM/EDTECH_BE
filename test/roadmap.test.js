'use strict';

/**
 * Exam roadmap: db/roadmaps/ (the order), src/services/roadmap.logic.js (the rules) and
 * GET /roadmap/:examCode. Also: Today's Study names the same next chapter.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const { createApp } = require('../src/app');
const { ExamCategory, Question, PracticeAttempt, MockSession } = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const catalog = require('../db/seed/catalog');
const ROADMAPS = require('../db/roadmaps');
const MODEL_PAPERS = require('../db/model_papers');
const logic = require('../src/services/roadmap.logic');

const OE = ROADMAPS.WBSETCL_OE;
const IT = ROADMAPS.ASRB_T3_T4_IT;
const DAY = 86_400_000;
const NOW = new Date('2026-12-31T10:00:00Z');

let mongod;
let server;
let base;

async function call(method, url, { body, cookie } = {}) {
  const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(cookie && { cookie }) }, body: body && JSON.stringify(body) });
  return { status: res.status, body: await res.json(), cookie: res.headers.get('set-cookie')?.split(';')[0] };
}
async function student(email, examCode) {
  const reg = await call('POST', '/auth/register', { body: { name: 'Road Student', email, password: 'secret123' } });
  assert.equal(reg.status, 201, JSON.stringify(reg.body));
  if (examCode) assert.equal((await call('PUT', '/me/target-exam', { cookie: reg.cookie, body: { examCode } })).status, 200);
  return { id: reg.body.data.user.id, cookie: reg.cookie };
}

let seq = 0;
const mkQuestion = (subject, topic) => {
  seq += 1;
  const oids = ['a', 'b', 'c', 'd'].map((c) => `opt_${seq.toString(16).padStart(6, '0')}${c}0`);
  return {
    code: `RM-T-${String(seq).padStart(5, '0')}`,
    exam_targets: [{ category: 'WBSETCL', tier: 'SINGLE' }, { category: 'ASRB', tier: 'PRELIMS' }],
    subject, topic, difficulty: 3,
    stem: { en: `Q${seq}`, bn: `প্রশ্ন ${seq}` },
    options: oids.map((oid, k) => ({ oid, text: { en: `${k}`, bn: `${k}` } })),
    correct_option_id: oids[0],
    solution: { steps: [{ en: 'Step', bn: 'ধাপ' }] },
    status: 'PUBLISHED',
  };
};

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('roadmap_test'));
  await Promise.all([ExamCategory.init(), Question.init(), MockSession.init()]);
  await ExamCategory.insertMany(catalog);
  for (const [s, topic] of [['quant', 'percentage'], ['computer', 'ms_word'], ['agriculture', 'ag_crops'], ['it', 'it_programming']]) {
    await Question.insertMany(Array.from({ length: 20 }, () => mkQuestion(s, topic)));
  }
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
});
test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

test('every chapter of the exam is on its roadmap exactly once', () => {
  for (const [code, roadmap] of Object.entries(ROADMAPS)) {
    assert.equal(roadmap.exam, code);
    const all = catalog.find((c) => c.exams.some((e) => e.code === code)).subjects.flatMap((s) => s.topics.map((t) => `${s.code}.${t.code}`));
    assert.deepEqual([...logic.chaptersOf(roadmap)].sort(), [...all].sort(), code);
    const ids = [...roadmap.phases, ...(roadmap.daily ? [roadmap.daily] : [])].map((p) => p.id);
    for (const p of roadmap.papers) {
      assert.ok(MODEL_PAPERS.some((e) => (e.def.set ?? e.def.exam) === p.set), p.set);
      assert.ok(p.after.every((id) => ids.includes(id)), p.set);
    }
  }
});

test('WBSETCL: "what the 2023 papers asked" is true chapter by chapter', () => {
  const asked = new Set(catalog.find((c) => c.code === 'WBSETCL').subjects.flatMap((s) => s.topics.filter((t) => /papers of 2023 came from here/.test(t.syllabus_note?.en ?? '')).map((t) => `${s.code}.${t.code}`)));
  assert.deepEqual(OE.phases.find((p) => p.id === 'asked').chapters.filter((k) => !asked.has(k)), []);
  assert.deepEqual(OE.phases.find((p) => p.id === 'rest').chapters.filter((k) => asked.has(k)), []);
});

test('the marks the notes quote are the official ones', () => {
  const sections = MODEL_PAPERS.find((e) => e.def.exam === 'WBSETCL_OE').def.sections;
  const of = (s) => sections.find((x) => x.subject === s);
  assert.deepEqual([of('computer').count, of('computer').minimum, of('bengali').minimum, sections.reduce((a, s) => a + s.count, 0)], [20, 8, 4, 85]);
  assert.equal(MODEL_PAPERS.find((e) => e.def.set === undefined && e.def.exam === 'ASRB_T3_T4_IT').def.sections.find((s) => s.subject === 'agriculture').count, 25);
});

test('next chapter: in order, past the ready ones, "looks solid" ones last, skipped ones never', () => {
  const stages = {};
  const stageOf = (k) => stages[k] ?? 'not_started';
  assert.deepEqual(logic.nextChapters(OE, stageOf), { main: 'quant.percentage', daily: null });
  assert.deepEqual(logic.nextChapters(IT, stageOf), { main: 'quant.percentage', daily: 'it.it_programming' });
  stages['quant.percentage'] = 'developing';
  stages['english.sentence_basics'] = 'practising';
  assert.equal(logic.nextChapters(OE, stageOf).main, 'english.sentence_basics', 'still being practised: not done');
  assert.equal(logic.nextChapters(OE, stageOf, { later: new Set(['english.sentence_basics']) }).main, 'gs.indian_history');
  assert.equal(logic.nextChapters(OE, stageOf, { skip: new Set(['english.sentence_basics', 'gs.indian_history']) }).main, 'quant.ratio_proportion');
  assert.equal(logic.nextChapters(OE, () => 'strong').main, null);
});

const papers = [...Array(3)].flatMap((_, i) => ['easy', 'standard', 'hard'].map((level) => ({ code: `${level}-${i + 1}`, level, available: true })));
const attempt = (code, pct, daysAgo, answered = 80) => ({ code, level: code.split('-')[0], score: pct, maxScore: 100, answered, total: 100, at: new Date(NOW - daysAgo * DAY) });
const advise = (attempts, before = { ready: 22, needed: 18 }, list = papers) => logic.paperAdvice({ papers: list, attempts, before, now: NOW });

test('which paper next: easy first, then exam level every week, hard only when steady', () => {
  assert.deepEqual(advise([], { ready: 3, needed: 18 }), { level: 'easy', reason: 'first', when: 'after_chapters', inDays: 0, paper: 'easy-1', again: false });
  assert.equal(advise([]).when, 'now');
  const afterWeak = advise([attempt('easy-1', 30, 8)]);
  assert.deepEqual([afterWeak.paper, afterWeak.reason, afterWeak.when], ['easy-2', 'easy_again', 'now']);
  const afterGood = advise([attempt('easy-1', 55, 2)]);
  assert.deepEqual([afterGood.paper, afterGood.reason, afterGood.when, afterGood.inDays], ['standard-1', 'easy_done', 'in_days', 5]);
  assert.equal(advise([attempt('standard-2', 70, 8), attempt('standard-1', 70, 15)]).level, 'standard', 'two papers are not yet steady');
  assert.equal(advise([attempt('standard-3', 68, 8), attempt('standard-2', 64, 15), attempt('standard-1', 61, 22)]).paper, 'hard-1');
  assert.equal(advise([attempt('standard-3', 90, 8), attempt('standard-2', 64, 15), attempt('standard-1', 61, 22)]).level, 'standard', 'scores that jump are not steady');
  assert.equal(advise([attempt('hard-1', 20, 8)]).reason, 'weekly', 'a hard paper taken first says nothing about the easy ones');
  const allTaken = advise([attempt('standard-3', 50, 8), attempt('standard-2', 50, 15), attempt('standard-1', 50, 22)]);
  assert.deepEqual([allTaken.paper, allTaken.again], ['standard-1', true], 'the oldest comes round again');
});

test('a paper left almost empty changes nothing, and a paper being updated is not offered', () => {
  const r = advise([attempt('easy-1', 5, 1, 10)]);
  assert.deepEqual([r.reason, r.when, r.paper], ['first', 'now', 'easy-2']);
  assert.equal(advise([], undefined, papers.map((p) => ({ ...p, available: p.code !== 'easy-1' }))).paper, 'easy-2');
  assert.equal(advise([], undefined, papers.map((p) => ({ ...p, available: false }))).paper, null);
});

test('readiness: average marks per section, how often the minimum was reached, weak chapters', () => {
  const sections = [{ subject: 'computer', name: { en: 'MS Office' }, count: 10, minimum: 4 }, { subject: 'quant', name: { en: 'Arithmetic' }, count: 10 }];
  const rows = (computerRight, computerWrong) => [
    ...Array.from({ length: 10 }, (_, i) => ({ subject: 'computer', topic: 'ms_word', outcome: i < computerRight ? 'CORRECT' : i < computerRight + computerWrong ? 'INCORRECT' : 'UNATTEMPTED' })),
    ...Array.from({ length: 10 }, () => ({ subject: 'quant', topic: 'percentage', outcome: 'CORRECT' })),
  ];
  const a = (right, wrong) => ({ score: 10 + right - wrong * 0.33, maxScore: 20, answered: 10 + right + wrong, total: 20, marking: { positive: 1, negative: 0.33 }, rows: rows(right, wrong) });
  assert.equal(logic.readinessOf({ sections, attempts: [] }), null);
  const r = logic.readinessOf({ sections, attempts: [a(5, 0), a(4, 3)] });
  assert.equal(r.papers, 2);
  assert.deepEqual(r.sections[0], { subject: 'computer', name: { en: 'MS Office' }, average: 4.01, maxMarks: 10, minimum: 4, reached: 1 });
  assert.deepEqual([r.sections[1].average, r.sections[1].minimum], [10, undefined]);
  assert.deepEqual(r.weak.map((u) => [u.key, u.correct, u.total, u.accuracy]), [['computer.ms_word', 9, 20, 45]]);
});

test('GET /roadmap: open to everyone, 404 without a roadmap', async () => {
  const res = await call('GET', '/roadmap/WBSETCL_OE');
  assert.equal(res.status, 200, JSON.stringify(res.body));
  const d = res.body.data;
  assert.equal(d.signedIn, false);
  assert.equal(d.next.main.key, 'quant.percentage');
  assert.deepEqual([d.next.main.hasLesson, d.next.main.questionCount], [true, 20]);
  assert.equal(d.daily, null);
  assert.equal(d.papers[0].count, 25);
  assert.match(d.papers[0].officialNote.en, /at least 4 in Bengali/);
  for (const c of d.phases.flatMap((p) => p.chapters)) assert.ok(c.name?.bn && c.subjectName?.bn, c.key);
  const asrb = (await call('GET', '/roadmap/ASRB_T3_T4_IT')).body.data;
  assert.equal(asrb.next.daily.key, 'it.it_programming');
  assert.deepEqual(asrb.papers.map((p) => p.set), ['ASRB_T3_T4_IT', 'ASRB_T3_T4_IT_MAINS']);
  assert.match(asrb.papers[1].officialNote.en, /Mains marks only/);
  assert.equal((await call('GET', '/roadmap/WBCS')).status, 404);
});

test('a student: weak chapter, papers and Today follow the same road', async () => {
  const u = await student('road-oe@example.com', 'WBSETCL_OE');
  const today = (await call('GET', '/me/today?tz=330', { cookie: u.cookie })).body.data;
  const step = today.items.filter((i) => i.source === 'roadmap');
  assert.deepEqual(step.map((i) => [i.kind, i.subject, i.topic]), [['learn', 'quant', 'percentage'], ['practice', 'quant', 'percentage']]);
  assert.equal(today.topPriorities[0].topic, 'percentage');

  const qs = await Question.find({ topic: 'ms_word' }).limit(12).lean();
  await PracticeAttempt.insertMany(qs.map((q, i) => ({ user_id: u.id, question_id: q._id, subject: 'computer', topic: 'ms_word', selected_option_id: q.options[i < 3 ? 0 : 1].oid, correct: i < 3, source: 'practice' })));
  const section = (subject, n, right) => Array.from({ length: n }, (_, i) => ({ subject, outcome: i < right ? 'CORRECT' : 'INCORRECT' }));
  const rows = [...section('bengali', 10, 6), ...section('computer', 20, 7), ...section('quant', 55, 40)];
  const qid = rows.map(() => new mongoose.Types.ObjectId());
  await MockSession.collection.insertOne({
    user_id: u.id, status: 'SUBMITTED', submitted_at: new Date(Date.now() - 2 * DAY),
    config: { model_paper: 'WBS-MP-1', marking: { positive: 1, negative: 0.33 } },
    questions: rows.map((r, i) => ({ qid: qid[i], seq: i + 1, subject: r.subject, topic: `${r.subject}_x` })),
    result: { score: 42.44, max_score: 85, per_question: rows.map((r, i) => ({ qid: qid[i], seq: i + 1, outcome: r.outcome })) },
  });
  const mine = await call('GET', '/roadmap/WBSETCL_OE', { cookie: u.cookie });
  assert.equal(mine.status, 200, JSON.stringify(mine.body));
  const d = mine.body.data;
  assert.equal(d.signedIn, true);
  assert.deepEqual(d.weak.map((c) => [c.key, c.accuracy]), [['computer.ms_word', 25]]);
  const p = d.papers[0];
  assert.equal(p.recent[0].code, 'WBS-MP-1');
  const office = p.readiness.sections.find((s) => s.subject === 'computer');
  assert.deepEqual([office.average, office.minimum, office.reached], [2.71, 8, 0]);
  assert.equal(p.readiness.sections.find((s) => s.subject === 'bengali').reached, 1);
  assert.deepEqual([p.advice.when, p.advice.inDays], ['in_days', 5]);
  // Someone else's papers are not mine.
  const other = await student('road-other@example.com');
  assert.equal((await call('GET', '/roadmap/WBSETCL_OE', { cookie: other.cookie })).body.data.papers[0].readiness, null);
});

test('ASRB student: Today also has a little IT for Mains, on the practice page', async () => {
  const u = await student('road-it@example.com', 'ASRB_T3_T4_IT');
  const items = (await call('GET', '/me/today?tz=330', { cookie: u.cookie })).body.data.items;
  assert.ok(items.some((i) => i.source === 'roadmap' && i.topic === 'percentage'));
  assert.deepEqual(items.filter((i) => i.source === 'roadmap_daily').map((i) => [i.kind, i.topic]), [['practice', 'it_programming']]);
});
