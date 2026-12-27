'use strict';

/** English Book learning engine (revision.logic.js): stages, due dates, shaky flag, mastery and level. */

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  applyResult, applyResults, scheduleLesson, replay, memoryState, emptyState, mastery, levelOf, dayOf, startOfDay, GAPS, MAX_STAGE, DAY, HOUR,
} = require('../src/services/english/revision.logic');
const { skillOf, SAME_SKILL, NEEDS } = require('../db/english/skills');
const { validateSkills } = require('../db/english/validate');

const T0 = new Date('2026-12-01T10:00:00+05:30').getTime(); // 10 a.m. in India
const D0 = dayOf(T0);
const at = (ms) => new Date(T0 + ms);
const dueIn = (s) => dayOf(s.due_at) - D0;
const right = { ok: true };
const written = { ok: true, written: true };
const wrong = { ok: false };
/** Answers on the given days: [[day, result], …] */
const run = (list, s = emptyState('k')) => list.reduce((acc, [day, r]) => applyResult(acc, r, at(day * DAY)), s);

test('schedule: right on each due day gives gaps of 1, 3, 7, 15, 30 and then 60 days', () => {
  let s = emptyState('k');
  let day = 0;
  const gaps = [];
  for (let i = 0; i < 8; i += 1) {
    s = applyResult(s, right, at(day * DAY));
    gaps.push(dueIn(s) - day);
    day = dueIn(s);
  }
  assert.deepEqual(gaps, [1, 3, 7, 15, 30, 60, 60, 60]);
  assert.equal(s.stage, MAX_STAGE);
  assert.deepEqual(GAPS, [1, 3, 7, 15, 30, 60]);
});

test('days are Indian calendar days: a review is due from midnight, not 24 hours later', () => {
  const lateEvening = new Date('2026-12-01T23:30:00+05:30');
  const s = applyResult(emptyState('k'), right, lateEvening);
  assert.equal(s.due_at.toISOString(), '2026-12-01T18:30:00.000Z');
  assert.equal(startOfDay(dayOf(lateEvening) + 1).getTime(), s.due_at.getTime());
  assert.equal(memoryState(s, new Date('2026-12-02T00:10:00+05:30')), 'due');
});

test('right before the due day neither rushes nor postpones the review', () => {
  const s = run([[0, right], [1, right]]); // next on day 4
  assert.equal(dueIn(s), 4);
  const early = run([[2, right], [3, right], [3, right]], s);
  assert.equal(dueIn(early), 4);
  assert.equal(early.stage, s.stage);
  assert.equal(dueIn(run([[4, right]], early)), 11);
});

test('wrong is always due tomorrow, even when right again the same day', () => {
  const s = run([[0, right], [1, right], [4, right]]);
  const again = applyResult(applyResult(s, wrong, at(5 * DAY)), right, at(5 * DAY + HOUR));
  assert.equal(dueIn(again), 6);
  assert.equal(memoryState(again, at(5 * DAY + HOUR)), 'learning');
  const first = applyResult(applyResult(s, right, at(5 * DAY)), { ok: false, skipped: true }, at(5 * DAY + HOUR));
  assert.equal(dueIn(first), 6, 'skipped counts the same');
  assert.equal(first.skipped, 1);
  assert.equal(first.right_days, s.right_days, 'a day with a miss is not a right day');
});

test('after a miss the gap falls back once, not to the very start for well-known topics', () => {
  const known = run([[0, right], [1, right], [4, right], [11, right]]); // waiting 15 days
  assert.equal(known.stage, 3);
  const missed = applyResult(applyResult(known, wrong, at(26 * DAY)), wrong, at(26 * DAY + HOUR));
  assert.equal(missed.stage, 1, 'two misses in one sitting fall back once');
  assert.equal(dueIn(run([[27, right]], missed)), 27 + 7);
});

test('memory after a long break: a longer real gap earns a longer next one', () => {
  const s = run([[0, right], [1, right], [31, right]]); // 30 days instead of 3
  assert.equal(dueIn(s), 31 + 60);
});

test('a finished lesson starts the schedule but is not memory', () => {
  const s = scheduleLesson(undefined, 'k', at(0));
  assert.equal(dueIn(s), 1);
  assert.equal(memoryState(s, at(5 * DAY)), 'new');
  assert.equal(dueIn(applyResult(s, right, at(HOUR))), 1, 'a quiz on the same day keeps tomorrow');
  const practised = run([[0, right], [1, right]]);
  assert.equal(scheduleLesson(practised, 'k', at(2 * DAY)), practised, 'an existing schedule is kept');
});

test('simulated students', () => {
  // Guessing or cramming: a hundred right answers in one day.
  let s = emptyState('k');
  for (let i = 0; i < 100; i += 1) s = applyResult(s, written, at(i * 60000));
  assert.equal(memoryState(s, at(HOUR * 3)), 'learning', 'one day can never be strong');

  // Steady: right on every due day (0, 1, 4, 11, 26, 56), writing the answers.
  const steady = [[0, written], [1, written], [4, written]];
  assert.equal(memoryState(run(steady), at(4 * DAY)), 'learning');
  assert.equal(memoryState(run([...steady, [11, written]]), at(11 * DAY)), 'strong');
  assert.equal(memoryState(run([...steady, [11, written], [26, written]]), at(26 * DAY)), 'strong');
  const mastered = run([...steady, [11, written], [26, written], [56, written]]);
  assert.equal(memoryState(mastered, at(56 * DAY)), 'mastered');
  assert.equal(memoryState(mastered, at(120 * DAY)), 'due', 'even mastered topics come back');

  // Practises daily: extra practice does not block progress.
  const daily = run(Array.from({ length: 57 }, (_, d) => [d, written]));
  assert.equal(memoryState(daily, at(56 * DAY)), 'mastered');

  // Only ever chooses from options: never strong.
  assert.equal(memoryState(run([0, 1, 4, 11, 26, 56].map((d) => [d, right])), at(56 * DAY)), 'learning');

  // Forgetful: a miss needs a new long gap before it is strong again.
  const slipped = run([[12, wrong]], run([...steady, [11, written]]));
  assert.equal(memoryState(slipped, at(12 * DAY)), 'weak');
  assert.equal(memoryState(run([[13, written]], slipped), at(13 * DAY)), 'learning');
});

test('states saved before this schedule still work', () => {
  const old = { concept: 'k', stage: 6, due_at: at(0), seen: 9, correct: 9, streak: 9, recent: [1, 1, 1], last_seen_at: at(-60 * DAY), mastery: 1, level: 3 };
  const s = applyResult(old, right, at(0));
  assert.equal(s.stage, MAX_STAGE);
  assert.equal(dueIn(s), 60);
  assert.equal(memoryState(s, at(0)), 'learning', 'the evidence has to be shown again');
});

test('replay rebuilds states from history in time order, joining concepts of one skill', () => {
  const states = replay([
    { at: at(DAY), concept: 'be.present_main', correct: true, written: true, itemId: 'b' },
    { at: at(0), concept: 'aux.be_forms', lesson: true },
    { at: at(4 * DAY), concept: 'sentence.be_complement', correct: true, written: true, itemId: 'c' },
    { at: at(0), concept: 'svo.order', correct: false, itemId: 'd' },
  ], skillOf);
  assert.deepEqual([...states.keys()].sort(), ['aux.be_forms', 'svo.order']);
  const be = states.get('aux.be_forms');
  assert.equal(be.right_days, 2);
  assert.equal(dueIn(be), 11);
  assert.equal(be.last_concept, 'sentence.be_complement');
});

test('skill map: valid, and the checker catches mistakes', () => {
  assert.deepEqual(validateSkills(), []);
  assert.equal(skillOf('be.present_main'), 'aux.be_forms');
  assert.equal(skillOf('voice.basics'), 'voice.basics');
  assert.match(validateSkills({ groups: [...SAME_SKILL, ['svo.order', 'no.such']] }).join('\n'), /"no.such" is not in[^]*"svo.order" is in two groups|"svo.order" is in two groups/);
  assert.match(validateSkills({ needs: { ...NEEDS, 'L0-02': ['L2-02'] } }).join('\n'), /L0-02 needs "L2-02", which is not taught earlier/);
});

test('mastery weighs recent answers more; level is earned with enough answers', () => {
  assert.equal(mastery([]), 0);
  assert.equal(mastery([1, 1, 1]), 1);
  assert.ok(mastery([0, 0, 1]) > mastery([1, 0, 0]));
  assert.equal(levelOf(0.5, 20), 1);
  assert.equal(levelOf(0.9, 5), 2, 'too few answers for advanced');
  assert.equal(levelOf(0.9, 8), 3);
  let s = emptyState('k');
  for (let i = 0; i < 15; i += 1) s = applyResult(s, { ok: true }, at(i * DAY));
  assert.equal(s.recent.length, 10, 'only the last 10 are kept');
  assert.equal(s.level, 3);
});

test('applyResults works through a quiz in order and never mutates its input', () => {
  const start = new Map([['a', { ...emptyState('a'), stage: 3 }]]);
  const frozen = JSON.stringify([...start]);
  const out = applyResults(start, [
    { itemId: 'q1', concept: 'a', correct: false, skipped: false },
    { itemId: 'q2', concept: 'b', correct: true, skipped: false },
    { itemId: 'q3', concept: 'a', correct: true, skipped: false },
  ], at(0));
  assert.equal(JSON.stringify([...start]), frozen);
  assert.equal(out.get('a').stage, 1, '3 → 1 (wrong); the right answer in the same sitting does not climb');
  assert.deepEqual(out.get('a').item_history.map((h) => h.item), ['q1', 'q3']);
  assert.equal(out.get('b').stage, 0);
  assert.throws(() => applyResult(emptyState('x'), { ok: true }), /at/);
});

// ------------------------------------------------------------------------------------------------ Mock B selection

const { selectRevision, selectEarlier, conceptPriority } = require('../src/services/english/revision.logic');
const { loadChapterFiles } = require('../db/english');

const POOL = loadChapterFiles().flatMap(({ chapter }) => chapter.parts.flatMap((p) => p.items.map((item) => ({ item, partId: p.id, chapterId: chapter.id }))));
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const NOW = new Date(T0 + 30 * DAY);

test('revision set: right size, no repeats, at most 3 per concept, at least 3 types', () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const set = selectRevision(POOL, new Map(), { size: 20, now: NOW, rng: seeded(seed) });
    assert.equal(set.length, 20);
    assert.equal(new Set(set.map((s) => s.item.id)).size, 20);
    const per = new Map();
    for (const s of set) per.set(s.concept, (per.get(s.concept) || 0) + 1);
    assert.ok(Math.max(...per.values()) <= 3, `seed ${seed}: per-concept cap`);
    assert.ok(new Set(set.map((s) => s.item.type)).size >= 3, `seed ${seed}: types`);
  }
  assert.deepEqual(selectRevision([], new Map(), { now: NOW }), []);
  assert.throws(() => selectRevision(POOL, new Map(), {}), /now/);
});

test('weak and overdue concepts come first; mastered ones still get a few slots', () => {
  const weak = 'tense.present_simple.negative';
  const strong = 'tense.present_simple.question';
  const states = new Map([
    [weak, { ...emptyState(weak), seen: 10, wrong: 6, correct: 4, mastery: 0.3, level: 1, due_at: new Date(T0 + 20 * DAY), last_seen_at: new Date(T0 + 25 * DAY), last_wrong_at: new Date(T0 + 28 * DAY) }],
    [strong, { ...emptyState(strong), seen: 20, correct: 20, streak: 20, mastery: 1, level: 3, right_days: 5, written_days: 3, gap: 30, due_at: new Date(T0 + 60 * DAY), last_seen_at: new Date(T0 + 29 * DAY) }],
  ]);
  assert.ok(conceptPriority(states.get(weak), { now: NOW.getTime() }) > conceptPriority(states.get(strong), { now: NOW.getTime() }));
  const concepts = new Set(POOL.map((e) => e.item.concept));
  let weakHits = 0;
  let others = 0;
  const runs = 30;
  for (let seed = 1; seed <= runs; seed += 1) {
    const set = selectRevision(POOL, states, { size: 20, now: NOW, rng: seeded(seed) });
    weakHits += set.filter((s) => s.concept === weak).length;
    others += set.filter((s) => s.concept !== weak && s.concept !== strong).length;
    const strongCount = set.filter((s) => s.concept === strong).length;
    assert.ok(strongCount >= 1 && strongCount <= 2, `seed ${seed}: mastered concept gets its ~10 % (got ${strongCount})`);
  }
  const perOther = others / (concepts.size - 2);
  assert.ok(weakHits > 1.5 * perOther, `weak ${weakHits} vs an average concept ${perOther.toFixed(1)}`);
});

test('at least 30 % from the current chapter; recently seen items and last type avoided', () => {
  for (let seed = 1; seed <= 10; seed += 1) {
    const set = selectRevision(POOL, new Map(), { size: 20, currentChapter: 'L0-05', now: NOW, rng: seeded(seed) });
    assert.ok(set.filter((s) => s.chapterId === 'L0-05').length >= 6, `seed ${seed}`);
  }
  const concept = 'svo.subject';
  const items = POOL.filter((e) => e.item.concept === concept);
  const seen = items.slice(0, items.length - 2).map((e) => ({ item: e.item.id, at: new Date(NOW.getTime() - DAY), ok: true }));
  const states = new Map([[concept, { ...emptyState(concept), seen: seen.length, correct: seen.length, mastery: 0.2, item_history: seen, last_seen_at: new Date(NOW.getTime() - DAY), due_at: new Date(NOW.getTime() - DAY) }]]);
  const only = items.map((e) => e);
  const set = selectRevision(only, states, { size: 2, now: NOW, rng: seeded(3) });
  const fresh = new Set(items.slice(-2).map((e) => e.item.id));
  assert.ok(set.every((s) => fresh.has(s.item.id)), 'the two unseen items are chosen');
});

test('earlier-topic questions: weak or due topics the lesson needs first, one per skill', () => {
  const item = (id, concept) => ({ item: { id, concept, type: 'fill', difficulty: 1 }, partId: 'p' });
  const pool = ['a', 'b', 'c', 'd'].flatMap((c) => [item(`${c}1`, c), item(`${c}2`, c)]);
  const strong = (c) => ({ ...emptyState(c), seen: 9, correct: 9, streak: 9, mastery: 1, last_seen_at: NOW, due_at: new Date(NOW.getTime() + 9 * DAY) });
  const weak = (c) => ({ ...strong(c), streak: 0, mastery: 0.4 });
  const states = new Map([['a', strong('a')], ['b', weak('b')], ['c', strong('c')], ['d', { ...weak('d'), item_history: [{ item: 'd1', at: NOW, ok: false }] }]]);
  for (let seed = 1; seed <= 10; seed += 1) {
    const got = selectEarlier(pool, states, { count: 3, needs: new Set(['c', 'd']), now: NOW, rng: seeded(seed) });
    assert.deepEqual(got.map((e) => e.item.concept), ['d', 'b', 'c']);
    assert.equal(got[0].item.id, 'd2', 'not the question seen this week');
  }
});
