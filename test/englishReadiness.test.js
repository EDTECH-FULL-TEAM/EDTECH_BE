'use strict';

/** Why a topic is weak and exam readiness (improvement plan §8). */

const test = require('node:test');
const assert = require('node:assert/strict');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const { buildReadiness, causeOf, slipOf, examOf, notCounted } = require('../src/services/english/readiness.logic');

const { skillOf } = require('../db/english/skills');

const DAY = 86400000;
const T0 = Date.UTC(2026, 9, 1, 6);
let n = 0;
const ans = (day, ok, x = {}) => ({ at: new Date(T0 + day * DAY), item: `i${(n += 1)}`, concept: 'c', skill: 'c', type: 'mcq', written: false, ok, given: ok ? null : 'x', right: 'y', vocab: false, ...x });
const typed = { type: 'correct', written: true };
const many = (count, day, ok, x) => Array.from({ length: count }, () => ans(day, ok, x));
const known = new Set(['he', 'goes', 'go', 'to', 'school', 'receive', 'letter', 'the', 'took', 'brought']);

test('a cause needs 5 answers on 2 days', () => {
  assert.equal(causeOf(many(4, 0, false).concat(many(0, 1, false))), null);
  assert.equal(causeOf(many(9, 0, false)), null, 'one day only');
  assert.equal(causeOf([...many(3, 0, false), ...many(3, 1, false)]).cause, 'not_understood');
});

test('causes: forgotten, cannot apply, spelling, wrong word, wrong in own text', () => {
  assert.equal(causeOf([...many(3, 0, true), ...many(2, 5, false), ...many(2, 10, false)]).cause, 'forgotten');
  assert.equal(causeOf([...many(14, 0, true), ...many(14, 9, false)]).cause, 'forgotten', 'long quizzes: the last 12 answers are of one day');
  assert.equal(causeOf([...many(4, 0, true), ...many(4, 1, false, typed)]).cause, 'apply');
  const slip = { ...typed, given: 'He recieve the letter', right: 'He receive the letter' };
  assert.equal(causeOf([...many(2, 0, false, slip), ...many(3, 1, false, slip)], { known }).cause, 'spelling');
  const word = { ...typed, given: 'He took the letter', right: 'He brought the letter' };
  assert.equal(causeOf([...many(2, 0, false, word), ...many(3, 1, false, word)], { known }).cause, 'word');
  const good = [...many(3, 0, true), ...many(3, 1, true)];
  assert.equal(causeOf(good), null);
  assert.equal(causeOf(good, { inText: 2 }).cause, 'in_text');
  assert.equal(slipOf('He go to school', 'He goes to school', known), null, 'a wrong verb form is grammar');
});

test('readiness: no number without evidence, and no overall figure until the whole paper is tested', () => {
  const empty = buildReadiness({ exam: 'police' });
  assert.equal(empty.overall, null);
  assert.ok(empty.skills.every((s) => s.percent === null && !s.ready));
  assert.equal(empty.marks.total, 50);

  const answers = [...many(20, 0, true, typed), ...many(15, 0, true, { type: 'build', written: true }), ...many(10, 0, true, { type: 'translate', written: true })];
  let r = buildReadiness({ answers, exam: 'police' });
  const skill = (id) => r.skills.find((s) => s.id === id);
  assert.equal(skill('grammar').percent, 100);
  assert.equal(skill('translation').ready, false, 'sentences alone do not show a whole passage');
  assert.equal(skill('translation').note, 'passage');
  assert.equal(r.overall, null);
  assert.equal(r.marks.tested, 20);

  const report = { at: new Date(T0), task: 'W6-01', title: {}, kind: 'newspaper', stage: 6, done: 8, total: 10, checks: [{ id: 'headline', ok: true }, { id: 'length', ok: true }], errors: 1, words: 180, ms: 20 * 60000, minutes: 25, seenModel: false };
  const passage = { ...report, kind: 'passage', stage: null, done: 5, total: 10 };
  r = buildReadiness({ answers, works: [report, report, passage], exam: 'police' });
  assert.equal(skill('report').percent, 90);
  assert.equal(skill('translation').percent, 75);
  assert.equal(r.overall, Math.round((20 * 75 + 10 * 90 + 10 * 100 + 10 * 100) / 50));
  assert.equal(r.next, 'translation');
  assert.equal(notCounted({ ...report, seenModel: true }), 'seen_model');
  assert.equal(notCounted({ ...report, ms: 40 * 60000 }), 'late');
  assert.equal(notCounted({ ...report, checks: [{ id: 'length', ok: false }] }), 'length');
});

test('a second try at the same question proves nothing; memory counts only answers after 7 days or more', () => {
  const again = many(20, 0, false, typed);
  const r = buildReadiness({ answers: [...again, ...again.map((a) => ({ ...a, ok: true, at: new Date(T0 + 8 * DAY) }))] });
  const get = (id) => r.skills.find((s) => s.id === id);
  assert.equal(get('grammar').percent, 0);
  assert.equal(get('memory').have, 1, 'one skill, one first answer after the gap');
});

test('exam from the target exam', () => {
  assert.deepEqual(['WBPSC_CLERKSHIP', 'WBPSC_MISC', 'WBP_CONSTABLE', 'KP_SI', 'WBCS', null].map(examOf), ['clerkship', 'misc', 'police', 'police', null, null]);
});

test('API records: finishing lessons gives no number; answers and reports do; every number has its evidence', async () => {
  const mongod = await MongoMemoryServer.create();
  try {
    await mongoose.connect(mongod.getUri('ready'));
    const { EnglishProgress, EnglishAttempt } = require('../src/models');
    const { readiness } = require('../src/services/english/readiness.service');
    const content = require('../src/services/english/content');
    await EnglishProgress.create({ user_id: 'u1', parts: Object.fromEntries(content.readingOrder().map((p) => [p, { completedAt: new Date() }])) });
    let r = await readiness('u1');
    assert.equal(r.overall, null);
    assert.ok(r.skills.every((s) => s.percent === null));
    assert.deepEqual(r.diagnosis.topics, []);

    const fixing = [...content.load().items.values()].map((h) => h.item).filter((it) => ['error', 'correct'].includes(it.type) && !/^L5/.test(content.conceptCard(it.concept).chapter));
    const per = Map.groupBy(fixing, (it) => skillOf(it.concept));
    const [skill, mine] = [...per].sort((a, b) => b[1].length - a[1].length)[0];
    assert.ok(mine.length >= 6);
    const items = mine.slice(0, 24);
    const other = fixing.filter((it) => skillOf(it.concept) !== skill).slice(0, 24 - items.length);
    for (const [i, day] of [0, 3].entries()) {
      const half = [...items, ...other].filter((_, k) => k % 2 === i);
      await EnglishAttempt.create({ user_id: 'u1', kind: 'part', mode: 'practice', token_hash: `h${i}`, submitted_at: new Date(T0 + day * DAY), items: half.map((it) => ({ id: it.id, concept: it.concept, type: it.type, ok: false, given: 'x' })) });
    }
    r = await readiness('u1', { exam: 'misc' });
    const grammar = r.skills.find((s) => s.id === 'grammar');
    assert.equal(grammar.percent, 0);
    assert.equal(grammar.evidence.total, 24);
    assert.ok(grammar.evidence.answers[0].prompt && grammar.evidence.answers[0].right);
    assert.equal(r.exam.id, 'misc');
    const topic = r.diagnosis.topics.find((t) => skillOf(t.concept.id) === skill);
    assert.equal(topic.cause, 'not_understood');
    assert.ok(topic.lesson.partId);
  } finally {
    await mongoose.disconnect();
    await mongod.stop();
  }
});
