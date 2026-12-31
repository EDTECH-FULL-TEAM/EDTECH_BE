'use strict';

/**
 * WBPSC Clerkship model papers: the frozen papers follow the official pattern, and a
 * student can take one end to end (printed order, 90 min, +1/−0.25, section scores,
 * mistakes filed under each question's own subject, ranks only within the same paper).
 * WBSETCL Office Executive and ASRB T-3/T-4 Prelims have their own papers in the same system
 * (second half of the file).
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const { Question, ExamCategory, MockSession, ReviewItem } = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const catalog = require('../db/seed/catalog');
const def = require('../db/model_papers/wbpsc_clerkship');
const frozen = require('../db/model_papers/wbpsc_clerkship.papers.json');
const exams = require('../db/seed/exams');
const service = require('../src/services/modelPapers.service');
const wbs = require('../db/model_papers/wbsetcl_oe');
const wbsFrozen = require('../db/model_papers/wbsetcl_oe.papers.json');
const wbsBundle = require('../db/model_papers/wbsetcl_oe.questions.json').questions;
const asrb = require('../db/model_papers/asrb_prelims');
const asrbFrozen = require('../db/model_papers/asrb_prelims.papers.json');
const asrbBundle = require('../db/model_papers/asrb_prelims.questions.json').questions;
const mains = require('../db/model_papers/asrb_mains');
const mainsFrozen = require('../db/model_papers/asrb_mains.papers.json');
const sets = require('../scripts/seedQuestionSets');
const { ensureModelPaperQuestions } = require('../scripts/seedModelPaperQuestions');
const { difficultySlots, layout, rounds, topicsIn, usable } = require('../scripts/buildModelPapers');

/* ----------------------------------------------------------- the papers */

test('the pattern is the official Clerkship Part-I scheme', () => {
  const stage = exams.WBPSC_CLERKSHIP.stages[0];
  assert.equal(def.minutes, stage.duration_min);
  for (const s of def.sections) {
    const official = stage.sections.find((x) => x.subject === s.subject);
    assert.ok(official, s.subject);
    assert.equal(s.count, official.num_questions, s.subject);
    assert.equal(Object.values(s.topics).reduce((a, b) => a + b, 0), s.count, `${s.subject} topic counts add up`);
    assert.equal(def.marking.positive, official.marks_per_question);
    assert.equal(def.marking.negative, official.negative_marks);
  }
});

test('batches: every batch topic override keeps the section total; levels are known', () => {
  for (const b of def.batches) {
    for (const l of b.levels) assert.ok(def.levels[l], l);
    for (const s of def.sections) {
      const topics = { ...s.topics, ...(b.topics?.[s.subject] ?? {}) };
      assert.equal(Object.values(topics).reduce((a, x) => a + x, 0), s.count, `${b.seed} ${s.subject}`);
    }
  }
});

test('fifteen frozen papers: 100 questions, the section counts, the layout, the level and no repeats', () => {
  assert.equal(frozen.papers.length, 15);
  const batchOf = (n) => [...def.batches].reverse().find((b) => n >= b.first);
  const all = new Set();
  const avg = { easy: [], standard: [], hard: [] };
  for (const [i, p] of frozen.papers.entries()) {
    const batch = batchOf(i + 1);
    const level = p.level ?? 'standard';
    assert.equal(level, batch.levels[i + 1 - batch.first], p.code);
    assert.equal(p.code, `CLK-MP-${i + 1}`);
    assert.equal(p.questions.length, 100, p.code);
    for (const s of def.sections) {
      const qs = p.questions.filter((q) => q.subject === s.subject);
      assert.equal(qs.length, s.count, `${p.code} ${s.subject}`);
      const topics = { ...s.topics, ...(batch.topics?.[s.subject] ?? {}) };
      for (const [topic, n] of Object.entries(topics)) assert.equal(qs.filter((q) => q.topic === topic).length, n, `${p.code} ${topic}`);
    }
    avg[level].push(p.questions.reduce((a, q) => a + q.difficulty, 0) / p.questions.length);
    // Q1–30 English, then GS and Arithmetic mixed (as in the 2023 paper).
    assert.ok(p.questions.slice(0, 30).every((q) => q.subject === 'english'), p.code);
    assert.ok(p.questions.slice(30).every((q) => q.subject !== 'english'), p.code);
    const tail = p.questions.slice(30, 60).map((q) => q.subject);
    assert.ok(tail.includes('gs') && tail.includes('quant'), `${p.code}: GS and Arithmetic are interleaved`);
    const hard = p.questions.filter((q) => q.difficulty >= 4).length;
    const easy = p.questions.filter((q) => q.difficulty <= 2).length;
    if (level === 'standard') {
      // Mostly exam level, some easier, some harder.
      assert.ok(hard >= 5 && hard <= 25, `${p.code} hard ${hard}`);
      assert.ok(easy >= 15 && easy <= 40, `${p.code} easy ${easy}`);
    } else if (level === 'easy') {
      assert.equal(hard, 0, `${p.code} has no hard question`);
      assert.ok(easy >= 60, `${p.code} easy ${easy}`);
    } else {
      assert.ok(hard >= 30, `${p.code} hard ${hard}`);
      assert.ok(easy <= 15, `${p.code} easy ${easy}`);
    }
    for (const q of p.questions) {
      assert.ok(!all.has(q.code), `${q.code} repeats`);
      all.add(q.code);
      assert.ok(usable(q.subject, q.topic, { code: q.code, stem: '' }), `${q.code} is a table-made question`);
    }
  }
  // The levels really differ: every easy paper is easier than every exam-level one, and so on.
  assert.ok(Math.max(...avg.easy) < Math.min(...avg.standard), JSON.stringify(avg));
  assert.ok(Math.max(...avg.standard) < Math.min(...avg.hard), JSON.stringify(avg));
});

test('builder helpers: difficulty slots follow the mix; layout spreads Arithmetic through GS', () => {
  const slots = difficultySlots(40);
  assert.equal(slots.length, 40);
  assert.deepEqual([2, 3, 4].map((d) => slots.filter((x) => x === d).length), [10, 22, 8]);
  const mk = (s, n) => Array.from({ length: n }, (_, i) => ({ subject: s, i }));
  const out = layout([mk('english', 30), mk('gs', 40), mk('quant', 30)]);
  assert.equal(out.length, 100);
  const firstQuant = out.findIndex((q) => q.subject === 'quant');
  assert.ok(firstQuant > 30 && firstQuant < 35);
  assert.ok(!out.slice(30).some((q, i, a) => i > 2 && a[i - 1].subject === 'quant' && a[i - 2].subject === 'quant' && q.subject === 'quant'), 'never three Arithmetic in a row');
  // Wording checks: geometry and current-affairs counting trivia are left out.
  assert.equal(usable('quant', 'number_system', { code: 'X', stem: 'O is the circumcentre of triangle ABC' }), false);
  assert.equal(usable('gs', 'current_affairs', { code: 'X', stem: 'How many medals were given?' }), false);
  assert.equal(usable('gs', 'static_gk', { code: 'GKQ-SGK-300-T4', stem: 'x' }), false);
  assert.equal(usable('gs', 'indian_gk', { code: 'GKQ-DAY-005-S15', stem: 'x' }), false);
  assert.equal(usable('gs', 'polity', { code: 'GKQ-POL-1', stem: 'Who appoints the Governor?' }), true);
});

/* ------------------------------------------------------------------ API */

let mongod;
let server;
let base;

async function api(method, url, body, user) {
  const res = await fetch(base + url, {
    method,
    headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json() };
}

/** Stand-in published questions carrying the frozen codes of papers 1 and 2. */
function stand(q, i) {
  const ids = ['a', 'b', 'c', 'd'].map((c) => `opt_${String(i).padStart(5, '0')}${c}`);
  return {
    code: q.code,
    exam_targets: [{ category: 'WBPSC', tier: 'PRELIMS' }],
    subject: q.subject,
    topic: q.topic,
    difficulty: q.difficulty,
    stem: { en: `Model paper question ${i}`, bn: `প্রশ্ন ${i}` },
    options: ids.map((oid, k) => ({ oid, text: { en: `${i}-${k}`, bn: `${i}-${k}` } })),
    correct_option_id: ids[0],
    solution: { steps: [{ en: 'Step', bn: 'ধাপ' }] },
    status: 'PUBLISHED',
  };
}

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('model_papers'));
  await Promise.all([Question.init(), ExamCategory.init(), MockSession.init(), ReviewItem.init()]);
  await ExamCategory.insertMany(catalog);
  await Question.insertMany([...frozen.papers[0].questions, ...frozen.papers[1].questions].map(stand));
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

async function keyOf(sessionId) {
  const { mockQuestionAlias } = require('../src/services/signedToken');
  const doc = await MockSession.findById(sessionId).select('+answer_key').lean();
  return Object.fromEntries(doc.questions.map((q) => [mockQuestionAlias(sessionId, String(q.qid)), { right: doc.answer_key[String(q.qid)], subject: q.subject }]));
}

test('list: anyone can see the papers; a paper with a missing question is not offered', async () => {
  service._resetAvailability();
  const res = await api('GET', '/model-papers');
  assert.equal(res.status, 200);
  const { papers, pattern } = res.body.data;
  assert.equal(papers.length, 15);
  assert.equal(pattern.minutes, 90);
  assert.deepEqual(pattern.sections.map((s) => s.count), [30, 40, 30]);
  assert.deepEqual(papers.map((p) => p.available), [true, true, ...Array(13).fill(false)]);
  assert.deepEqual(res.body.data.levels.map((l) => l.code), ['easy', 'standard', 'hard']);
  assert.deepEqual(papers.map((p) => p.level), [...Array(5).fill('standard'), 'easy', 'easy', 'easy', 'standard', 'standard', 'standard', 'standard', 'hard', 'hard', 'hard']);
  assert.equal(papers[12].levelName.bn, 'কঠিন');
  assert.equal(papers[0].title.en, 'WBPSC Clerkship Part-I · Model Paper 1');
});

test('start needs sign-in; an incomplete or unknown paper is refused', async () => {
  assert.equal((await api('POST', '/model-papers/CLK-MP-1/start', {})).status, 401);
  assert.equal((await api('POST', '/model-papers/CLK-MP-3/start', {}, 'u1')).status, 503);
  assert.equal((await api('POST', '/model-papers/CLK-MP-99/start', {}, 'u1')).status, 404);
  assert.equal((await api('POST', '/model-papers/bad/start', {}, 'u1')).status, 400);
});

test('a full attempt: printed order, official marking, section scores, mistakes per subject, same-paper ranks', async () => {
  const user = 'paper_taker';
  const started = await api('POST', '/model-papers/CLK-MP-1/start', { language: 'bn' }, user);
  assert.equal(started.status, 201, JSON.stringify(started.body));
  const s = started.body.data;
  assert.equal(s.questions.length, 100);
  assert.equal(s.config.timeLimitMinutes, 90);
  assert.equal(s.config.allowPause, false);
  assert.equal(s.config.subject, 'full_paper');
  assert.deepEqual([s.config.markingScheme.positive, s.config.markingScheme.negative, s.config.markingScheme.basis], [1, 0.25, 'OFFICIAL']);
  assert.equal(s.topicNames.percentage.en, 'Percentage');

  const doc = await MockSession.findById(s.sessionId).lean();
  assert.equal(doc.config.model_paper, 'CLK-MP-1');
  assert.deepEqual(doc.questions.map((q) => q.subject), frozen.papers[0].questions.map((q) => q.subject), 'printed order kept');

  // English all right, GS all wrong, Arithmetic skipped.
  const key = await keyOf(s.sessionId);
  const responses = s.questions
    .filter((q) => key[q.questionId].subject !== 'quant')
    .map((q) => ({
      questionId: q.questionId,
      selectedOptionId: key[q.questionId].subject === 'english' ? key[q.questionId].right : q.options.find((o) => o.optionId !== key[q.questionId].right).optionId,
      timeSpentSec: 30,
    }));
  const sub = await api('POST', '/mock/submit-session', { sessionId: s.sessionId, responses }, user);
  assert.equal(sub.status, 200, JSON.stringify(sub.body));
  assert.equal(sub.body.data.score, 30 - 40 * 0.25);

  const mistakes = await ReviewItem.find({ user_id: user, from_mistake: true }).lean();
  assert.equal(mistakes.length, 40);
  assert.ok(mistakes.every((m) => m.subject === 'gs'), 'mistakes are filed under GS, not "full_paper"');

  const a = await api('GET', `/mock/session/${s.sessionId}/analytics`, null, user);
  assert.equal(a.status, 200, JSON.stringify(a.body));
  const sections = Object.fromEntries(a.body.data.sectionBreakdown.map((r) => [r.subject, r]));
  assert.deepEqual([sections.english.marks, sections.gs.marks, sections.quant.marks], [30, -10, 0]);
  assert.equal(sections.quant.unattempted, 30);
  assert.match(sections.english.name.en, /^English/);
  assert.equal(a.body.data.subject.name.en, 'Full paper');
  assert.equal(a.body.data.modelPaper, 'CLK-MP-1');
  assert.ok(a.body.data.topicNames.percentage && a.body.data.topicNames.grammar, 'topic names from every section');

  // Peers: only the same paper counts.
  const other = await api('POST', '/model-papers/CLK-MP-2/start', {}, 'someone_else');
  await api('POST', '/mock/submit-session', { sessionId: other.body.data.sessionId, responses: [] }, 'someone_else');
  const again = await api('GET', `/mock/session/${s.sessionId}/analytics`, null, user);
  assert.equal(again.body.data.peers.peers, 0);

  // The list shows the student's best score.
  service._resetAvailability();
  const list = await api('GET', '/model-papers', null, user);
  const p1 = list.body.data.papers[0];
  assert.equal(p1.attempts, 1);
  assert.equal(p1.best.score, 20);
});

/* ------------------------------------------ WBSETCL Office Executive */

const setQuestions = new Map(sets.setFiles().flatMap((f) => {
  const set = sets.readSet(f);
  return set.questions.map((q) => [sets.codeOf(q.k), { set, q }]);
}));

const wbsBatch = (n) => wbs.batches.findLast((b) => n >= b.first);

test('WBSETCL: the pattern is the official 2026 scheme, with its minimum marks', () => {
  const stage = exams.WBSETCL_OE.stages[0];
  assert.equal(wbs.minutes, stage.duration_min);
  assert.equal(wbs.sections.reduce((a, s) => a + s.count, 0), 85);
  for (const s of wbs.sections) {
    const official = stage.sections.find((x) => x.subject === s.subject);
    assert.ok(official, s.subject);
    assert.equal(s.count, official.num_questions, s.subject);
    assert.deepEqual([wbs.marking.positive, wbs.marking.negative], [official.marks_per_question, official.negative_marks]);
    for (let n = 1; n <= 25; n++) assert.equal(Object.values(topicsIn(s, n, wbsBatch(n))).reduce((a, b) => a + b, 0), s.count, `${s.subject} paper ${n}`);
  }
  assert.deepEqual(service.sectionMinimums('WBS-MP-1'), { bengali: 4, computer: 8 });
  assert.equal(service.sectionMinimums('CLK-MP-1'), null);
});

test('WBSETCL: twenty-five papers in section order, no repeats, whole passages, no real exam question', () => {
  assert.equal(wbsFrozen.papers.length, 25);
  const byLevel = { easy: [], standard: [], hard: [] };
  const usedPassages = new Set();
  const clerkship = new Set(frozen.papers.flatMap((p) => p.questions.map((q) => q.code)));
  const inBundle = new Set(wbsBundle.map((q) => q.code));
  const all = new Set();
  const stems = new Set();
  for (const [i, p] of wbsFrozen.papers.entries()) {
    assert.deepEqual(p.questions.map((q) => q.subject), wbs.sections.flatMap((s) => Array(s.count).fill(s.subject)), p.code);
    for (const s of wbs.sections) {
      for (const [topic, n] of Object.entries(topicsIn(s, i + 1, wbsBatch(i + 1)))) assert.equal(p.questions.filter((q) => q.subject === s.subject && q.topic === topic).length, n, `${p.code} ${topic}`);
    }
    const passages = p.questions.filter((q) => q.topic === 'bn_passage').map((q) => setQuestions.get(q.code).q.p);
    assert.equal(new Set(passages).size, 1, `${p.code}: one passage`);
    assert.ok(!usedPassages.has(passages[0]), `${p.code}: its own passage`);
    usedPassages.add(passages[0]);
    byLevel[p.level].push(p.questions.reduce((a, q) => a + q.difficulty, 0) / 85);
    for (const q of p.questions) {
      assert.ok(!all.has(q.code), `${q.code} repeats`);
      all.add(q.code);
      // Every question has a home that reaches production: a set, the GK library or the papers' own file.
      assert.ok(setQuestions.has(q.code) || q.code.startsWith('GKQ-') || inBundle.has(q.code), q.code);
      assert.ok(!wbs.leaveOut.codes.includes(q.code), q.code);
      if (i >= 5) assert.ok(!clerkship.has(q.code), `${q.code} is in a Clerkship paper too`);
    }
  }
  const later = new Set(wbsFrozen.papers.slice(5).flatMap((p) => p.questions.map((q) => q.code)));
  for (const q of wbsBundle) {
    assert.notEqual(q.pyq?.is_pyq, true, q.code);
    assert.ok(q.exam_targets.some((t) => t.category === 'WBSETCL'), q.code);
    assert.ok(q.stem.bn && q.options.some((o) => o.oid === q.correct_option_id), q.code);
    assert.ok(!stems.has(q.stem.en), q.stem.en);
    stems.add(q.stem.en);
    if (later.has(q.code)) assert.ok(!wbs.leaveOut.stem.test(q.stem.en) && !wbs.leaveOut.stemBn.test(q.stem.bn), q.code);
  }
  assert.deepEqual(Object.values(byLevel).map((l) => l.length), [5, 15, 5]);
  assert.ok(Math.max(...byLevel.easy) < Math.min(...byLevel.standard) && Math.max(...byLevel.standard) < Math.min(...byLevel.hard), JSON.stringify(byLevel));
});

/* ------------------------------------------------- ASRB T-3 / T-4 Prelims */

test('ASRB: the pattern is the official Prelims scheme', () => {
  const stage = exams.ASRB_T3_T4_IT.stages[0];
  assert.equal(asrb.minutes, stage.duration_min);
  assert.deepEqual(asrb.sections.map((s) => s.subject), stage.sections.map((s) => s.subject), 'the printed order of the sections');
  for (const s of asrb.sections) {
    const official = stage.sections.find((x) => x.subject === s.subject);
    assert.equal(s.count, official.num_questions, s.subject);
    assert.equal(Object.values(s.topics).reduce((a, b) => a + b, 0), s.count, s.subject);
    assert.deepEqual([asrb.marking.positive, asrb.marking.negative], [official.marks_per_question, official.negative_marks]);
  }
});

test('ASRB: 25 papers of 100, no repeats, nothing shared with another exam\'s papers, no real exam question', () => {
  assert.equal(asrbFrozen.papers.length, 25);
  const inBundle = new Set(asrbBundle.map((q) => q.code));
  const elsewhere = new Set([...frozen.papers, ...wbsFrozen.papers].flatMap((p) => p.questions.map((q) => q.code)));
  const all = new Set();
  const avg = { easy: [], standard: [], hard: [] };
  for (const p of asrbFrozen.papers) {
    assert.deepEqual(p.questions.map((q) => q.subject), asrb.sections.flatMap((s) => Array(s.count).fill(s.subject)), p.code);
    for (const s of asrb.sections) {
      for (const [topic, n] of Object.entries(s.topics)) assert.equal(p.questions.filter((q) => q.subject === s.subject && q.topic === topic).length, n, `${p.code} ${topic}`);
    }
    avg[p.level].push(p.questions.reduce((a, q) => a + q.difficulty, 0) / 100);
    for (const q of p.questions) {
      assert.ok(!all.has(q.code), `${q.code} repeats`);
      all.add(q.code);
      assert.ok(!elsewhere.has(q.code), `${q.code} is in another exam's paper`);
      // Every question has a home that reaches production.
      assert.ok(setQuestions.has(q.code) || q.code.startsWith('GKQ-') || inBundle.has(q.code), q.code);
    }
  }
  for (const q of asrbBundle) {
    assert.notEqual(q.pyq?.is_pyq, true, q.code);
    assert.ok(q.exam_targets.some((t) => t.category === 'ASRB'), q.code);
    assert.ok(q.stem.en && q.options.some((o) => o.oid === q.correct_option_id), q.code);
  }
  assert.deepEqual([avg.easy.length, avg.standard.length, avg.hard.length], [6, 13, 6]);
  assert.ok(Math.max(...avg.easy) < Math.min(...avg.standard) && Math.max(...avg.standard) < Math.min(...avg.hard), JSON.stringify(avg));
});

/* --------------------------------------------- ASRB T-3 / T-4 Mains (IT) */

test('ASRB Mains: the pattern is the official second stage, ten questions from each of the 10 units', () => {
  const stage = exams.ASRB_T3_T4_IT.stages[1];
  assert.equal(stage.tier, 'MAINS');
  assert.equal(mains.minutes, stage.duration_min);
  assert.equal(mains.sections.length, 1);
  const [s] = mains.sections;
  assert.equal(s.count, 100);
  assert.equal(s.count * mains.marking.positive, 300);
  assert.equal(mains.marking.negative, 1);
  assert.equal(Object.keys(s.topics).length, 10);
  assert.ok(Object.values(s.topics).every((n) => n === 10));
  const units = catalog.find((c) => c.code === 'ASRB').subjects.find((x) => x.code === 'it').topics.map((t) => t.code).sort();
  assert.deepEqual(Object.keys(s.topics).sort(), units, 'every IT chapter is in the papers');
});

test('rounds: one question of every topic in turn', () => {
  const q = (topic, code) => ({ topic, code });
  assert.deepEqual(rounds([q('a', 1), q('a', 2), q('b', 3), q('b', 4), q('c', 5), q('c', 6)]).map((x) => x.code), [1, 3, 5, 2, 4, 6]);
});

test('ASRB Mains: ten papers of 100 from our IT sets, no repeats, the units mixed, levels in order', () => {
  assert.deepEqual(mainsFrozen.papers.map((p) => p.code), Array.from({ length: 10 }, (_, i) => `ASRBM-MP-${i + 1}`));
  const all = new Set();
  const avg = { easy: [], standard: [], hard: [] };
  for (const p of mainsFrozen.papers) {
    assert.equal(p.questions.length, 100, p.code);
    for (let round = 0; round < 10; round++) assert.equal(new Set(p.questions.slice(round * 10, round * 10 + 10).map((q) => q.topic)).size, 10, `${p.code} round ${round + 1}`);
    avg[p.level].push(p.questions.reduce((a, q) => a + q.difficulty, 0) / 100);
    for (const q of p.questions) {
      assert.ok(!all.has(q.code), `${q.code} repeats`);
      all.add(q.code);
      const home = setQuestions.get(q.code);
      assert.ok(home, `${q.code} has no home that reaches production`);
      assert.deepEqual([home.set.subject, home.set.topic, home.q.d], [q.subject, q.topic, q.difficulty], q.code);
    }
  }
  assert.deepEqual([avg.easy.length, avg.standard.length, avg.hard.length], [2, 6, 2]);
  assert.ok(Math.max(...avg.easy) < Math.min(...avg.standard) && Math.max(...avg.standard) < Math.min(...avg.hard), JSON.stringify(avg));
});

test('ASRB Mains: a paper runs end to end at +3 / −1 for 120 minutes', async () => {
  const paper = mainsFrozen.papers[0];
  await Question.create(paper.questions.map((q) => sets.toQuestion(setQuestions.get(q.code).set, setQuestions.get(q.code).q)).map((q) => ({ ...q, status: 'PUBLISHED' })));
  service._resetAvailability();
  const user = 'asrb_mains';
  const list = (await api('GET', '/model-papers?exam=ASRB_T3_T4_IT_MAINS', null, user)).body.data;
  assert.equal(list.exam, 'ASRB_T3_T4_IT_MAINS');
  assert.deepEqual([list.pattern.minutes, list.pattern.marking.positive, list.pattern.marking.negative], [120, 3, 1]);
  assert.equal(list.papers[0].available, true);
  const started = await api('POST', '/model-papers/ASRBM-MP-1/start', { language: 'bn' }, user);
  assert.equal(started.status, 201, JSON.stringify(started.body));
  const s = started.body.data;
  assert.deepEqual([s.questions.length, s.config.timeLimitMinutes, s.config.category], [100, 120, 'ASRB']);
  assert.deepEqual([s.config.markingScheme.positive, s.config.markingScheme.negative, s.config.markingScheme.basis], [3, 1, 'OFFICIAL']);
  const key = await keyOf(s.sessionId);
  // 10 right, 4 wrong: 30 - 4.
  const responses = s.questions.slice(0, 14).map((q, i) => ({ questionId: q.questionId, selectedOptionId: i < 10 ? key[q.questionId].right : q.options.find((o) => o.optionId !== key[q.questionId].right).optionId, timeSpentSec: 30 }));
  const sub = await api('POST', '/mock/submit-session', { sessionId: s.sessionId, responses }, user);
  assert.equal(sub.body.data.score, 26, JSON.stringify(sub.body));
});

test('WBSETCL: bank questions are found by content when their code differs here, and a paper runs end to end', async () => {
  const paper = wbsFrozen.papers[0];
  const generated = paper.questions.map((q) => wbsBundle.find((b) => b.code === q.code)).filter(Boolean);
  const [sameCode, otherCode, takenCode] = generated;
  const doc = (q, code = q.code) => ({ ...q, code, status: 'PUBLISHED' });
  const strangerOf = (code) => ({ ...stand({ code, subject: 'quant', topic: 'average', difficulty: 2 }, 90000 + Number(code.slice(-4))) });
  // 1: here under its own code. 2: here under another code, its own code being another question.
  // 3: not here, and its code is taken. All others: not here.
  await Question.create([doc(sameCode), doc(otherCode, 'QA-ENG-900001'), strangerOf(otherCode.code), strangerOf(takenCode.code)]);
  const r = await ensureModelPaperQuestions();
  assert.deepEqual([r.total, r.kept, r.matched], [wbsBundle.length + asrbBundle.length, 1, 1]);
  assert.equal(r.codes[otherCode.code], 'QA-ENG-900001');
  assert.match(r.codes[takenCode.code], /^WBS-MPQ-[0-9A-F]{10}$/);
  assert.equal((await ensureModelPaperQuestions()).inserted, 0, 'a second run adds nothing');
  await mongoose.connection.db.collection('seed_state').updateOne({ _id: 'model_papers' }, { $set: { codes: r.codes } }, { upsert: true });
  const rest = paper.questions.filter((q) => !wbsBundle.some((b) => b.code === q.code));
  await Question.create(rest.map((q, i) => (setQuestions.has(q.code) ? sets.toQuestion(setQuestions.get(q.code).set, setQuestions.get(q.code).q) : stand(q, 80000 + i))));

  service._resetAvailability();
  const user = 'office_executive';
  const list = (await api('GET', '/model-papers?exam=WBSETCL_OE', null, user)).body.data;
  assert.equal(list.exam, 'WBSETCL_OE');
  assert.deepEqual(list.exams.map((e) => [e.code, e.count]), [['WBPSC_CLERKSHIP', 15], ['WBSETCL_OE', 25], ['ASRB_T3_T4_IT', 25], ['ASRB_T3_T4_IT_MAINS', 10]]);
  assert.deepEqual(list.papers.map((p) => p.available), [true, ...Array(24).fill(false)]);
  assert.equal(list.pattern.sections.find((s) => s.subject === 'computer').minimum, 8);
  assert.equal((await api('GET', '/model-papers')).body.data.exam, 'WBPSC_CLERKSHIP', 'the default stays Clerkship');

  const started = await api('POST', '/model-papers/WBS-MP-1/start', { language: 'bn' }, user);
  assert.equal(started.status, 201, JSON.stringify(started.body));
  const s = started.body.data;
  assert.deepEqual([s.questions.length, s.config.timeLimitMinutes, s.config.category], [85, 90, 'WBSETCL']);
  assert.deepEqual([s.config.markingScheme.positive, s.config.markingScheme.negative, s.config.markingScheme.basis], [1, 0.33, 'OFFICIAL']);
  const at = paper.questions.findIndex((q) => q.code === otherCode.code);
  assert.equal(s.questions[at].stem.en, otherCode.stem.en, 'the question meant for that place, not the one that has its code');
  assert.equal(s.questions[paper.questions.findIndex((q) => q.code === takenCode.code)].stem.en, takenCode.stem.en);

  // Bengali: five right (minimum 4). MS Office: seven right (minimum 8).
  const key = await keyOf(s.sessionId);
  const left = { bengali: 5, computer: 7 };
  const responses = s.questions
    .filter((q) => (left[key[q.questionId].subject] ?? 0) > 0 && left[key[q.questionId].subject]--)
    .map((q) => ({ questionId: q.questionId, selectedOptionId: key[q.questionId].right, timeSpentSec: 20 }));
  const sub = await api('POST', '/mock/submit-session', { sessionId: s.sessionId, responses }, user);
  assert.equal(sub.body.data.score, 12, JSON.stringify(sub.body));
  const rows = (await api('GET', `/mock/session/${s.sessionId}/analytics`, null, user)).body.data.sectionBreakdown;
  assert.deepEqual(rows.map((x) => [x.subject, x.marks, x.minimum ?? null]), [['bengali', 5, 4], ['english', 0, null], ['quant', 0, null], ['reasoning', 0, null], ['gs', 0, null], ['computer', 7, 8]]);
});
