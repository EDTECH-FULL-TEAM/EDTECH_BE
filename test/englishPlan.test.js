'use strict';

/** "আজকের পড়া": which blocks are offered, why, and what is said about topics not studied yet (plan.logic.js). */

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildPlan, examChapters, streakOf, recallList } = require('../src/services/english/plan.logic');
const { dayOf } = require('../src/services/english/revision.logic');
const { CHAPTERS } = require('../db/english/course');

const DAY = 86400000;
const now = Date.parse('2026-12-27T06:00:00Z');
const at = (days) => new Date(now + days * DAY);
const state = (concept, over = {}) => ({ concept, last_concept: concept, due_at: at(-1), last_wrong_at: null, seen: 4, mastery: 0.5, streak: 1, ...over });
const order = ['L0-05-p01', 'L0-05-p02', 'L0-07-p01', 'L2-02-p01', 'L6-15-p01'];
const stages = [
  { beside: 0, tasks: [{ id: 'W1', title: 'one', state: null }] },
  { beside: 5, tasks: [{ id: 'W2', title: 'two', state: null }] },
];
const input = (over = {}) => ({
  now, states: [], order, chapterOf: (id) => id.slice(0, 5), parts: {}, last: null, stages,
  paragraphs: [{ id: 'P1', title: 'p', level: 'hard' }, { id: 'P2', title: 'q', level: 'easy' }],
  spoken: [{ id: 'S1-01', title: 's', minutes: 44, done: true }, { id: 'S1-02', title: 't', minutes: 45, done: false }],
  days: new Set([dayOf(now) - 1]),
  doneToday: { recall: 0, lessons: 0, vocabulary: false, sentence: false, writing: false, speaking: false },
  examDate: null, targetExam: null, ...over,
});
const block = (plan, size, id) => plan.sizes[size].find((b) => b.id === id);
const done = (...ids) => Object.fromEntries(ids.map((id) => [id, { completedAt: at(-3) }]));

test('every size adds up to its minutes, also for a new student with nothing to recall', () => {
  for (const d of [input(), input({ states: [state('a'), state('b')] }), input({ spoken: [], stages: [] })]) {
    const plan = buildPlan(d);
    for (const size of [15, 30, 60]) assert.equal(plan.sizes[size].reduce((n, b) => n + b.minutes, 0), size);
  }
  assert.equal(block(buildPlan(input()), 30, 'recall'), undefined);
});

test('two students with different weak points get different plans', () => {
  const a = buildPlan(input({ states: [state('articles.a_an')] }));
  const b = buildPlan(input({ states: [state('tense.past')] }));
  assert.deepEqual(block(a, 30, 'recall').concepts, ['articles.a_an']);
  assert.deepEqual(block(b, 30, 'recall').concepts, ['tense.past']);
});

test('a rule answered wrong yesterday comes first and says so', () => {
  const list = recallList([
    state('old', { due_at: at(-20) }),
    state('yesterday', { due_at: at(0), last_wrong_at: at(-1) }),
    state('earlier', { last_wrong_at: at(-6) }),
    state('later', { due_at: at(5), mastery: 0.9, streak: 3 }),
  ], now);
  assert.deepEqual(list.map((x) => [x.state.concept, x.reason]), [['yesterday', 'wrong_yesterday'], ['old', 'due'], ['earlier', 'wrong_before']]);
});

test('whatever can hold unstudied rules is marked; recall never is', () => {
  const plan = buildPlan(input({ states: [state('a')] }));
  for (const b of plan.sizes[60]) assert.equal(b.isNew, !['recall', 'writing'].includes(b.id) , b.id);
  const beyond = buildPlan(input({ stages: [stages[1]] }));
  assert.equal(block(beyond, 30, 'writing').isNew, true, 'the only task left is above the level reached');
  assert.equal(block(plan, 30, 'sentence').paragraph.id, 'P2', 'a beginner gets an easy paragraph');
});

test('a half-read lesson is offered again for three days, then the first unread one', () => {
  const read = (days) => block(buildPlan(input({ parts: done('L0-05-p01'), last: { part: 'L0-07-p01', at: at(days) } })), 15, 'lesson');
  assert.deepEqual([read(-1).partId, read(-1).reason], ['L0-07-p01', 'continue']);
  assert.deepEqual([read(-5).partId, read(-5).reason], ['L0-05-p02', 'next']);
});

test('after a week away: a short plan with three topics, no penalty', () => {
  const states = ['a', 'b', 'c', 'd', 'e'].map((c, i) => state(c, { due_at: at(-i) }));
  const plan = buildPlan(input({ states, days: new Set([dayOf(now) - 9]) }));
  assert.equal(plan.comeback, true);
  assert.equal(plan.suggested, 15);
  assert.deepEqual(block(plan, 60, 'recall').concepts, ['e', 'd', 'c']);
  assert.equal(block(plan, 15, 'recall').reason, 'forgotten');
  assert.equal(buildPlan(input({ days: new Set() })).comeback, false, 'a new student is not "back"');
});

test('a near exam date puts the short route first; a far or past one does not', () => {
  const lesson = (days) => buildPlan(input({ parts: done('L0-05-p01', 'L0-05-p02'), examDate: at(days), targetExam: 'WBP_SI' }));
  assert.equal(block(lesson(30), 30, 'lesson').partId, 'L2-02-p01', 'L0-07 is not on the route');
  assert.equal(block(lesson(30), 30, 'lesson').reason, 'exam');
  assert.deepEqual(lesson(30).exam, { daysLeft: 30 });
  for (const days of [200, -3]) {
    assert.equal(lesson(days).exam, null);
    assert.equal(block(lesson(days), 30, 'lesson').partId, 'L0-07-p01');
  }
});

test('the exam route is short, exists in the Book, and ends with the paper of the student\'s own exam', () => {
  const ids = new Set(CHAPTERS.map((c) => c.id));
  for (const [exam, own, other] of [['WBP_SI', 'L6-15', 'L6-14'], ['WBPSC_CLERKSHIP', 'L6-14', 'L6-15'], ['WBPSC_MISC', 'L6-16', 'L6-14']]) {
    const route = examChapters(exam);
    assert.ok(route.size <= 30);
    assert.ok([...route].every((id) => ids.has(id)));
    assert.ok(route.has(own) && !route.has(other));
  }
});

test('the streak keeps yesterday\'s count in the morning and ends after a missed day', () => {
  const t = dayOf(now);
  assert.equal(streakOf(new Set([t - 3, t - 2, t - 1]), t), 3);
  assert.equal(streakOf(new Set([t - 1, t]), t), 2);
  assert.equal(streakOf(new Set([t - 2]), t), 0);
});
