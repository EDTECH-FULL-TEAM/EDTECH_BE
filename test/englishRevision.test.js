'use strict';

/** English Book learning engine (revision.logic.js): stages, due dates, shaky flag, mastery and level. */

const test = require('node:test');
const assert = require('node:assert/strict');
const { applyResult, applyResults, emptyState, mastery, levelOf, INTERVALS, MAX_STAGE, DAY, HOUR } = require('../src/services/english/revision.logic');

const T0 = new Date('2026-12-01T10:00:00Z').getTime();
const at = (ms) => new Date(T0 + ms);

test('right answers climb one stage per 12 hours and push the due date out', () => {
  let s = applyResult(emptyState('svo.order'), { ok: true, item: 'a' }, at(0));
  assert.equal(s.stage, 1);
  assert.equal(s.due_at.getTime(), T0 + INTERVALS[1] * DAY);
  s = applyResult(s, { ok: true, item: 'b' }, at(HOUR)); // same sitting
  assert.equal(s.stage, 1, 'no second climb within 12 h');
  s = applyResult(s, { ok: true, item: 'c' }, at(13 * HOUR));
  assert.equal(s.stage, 2);
  for (let i = 0; i < 20; i += 1) s = applyResult(s, { ok: true }, at((i + 2) * DAY));
  assert.equal(s.stage, MAX_STAGE, 'capped');
  assert.equal(s.correct, 23);
  assert.equal(s.streak, 23);
});

test('a wrong or skipped answer drops two stages and makes the concept due tomorrow', () => {
  let s = { ...emptyState('k'), stage: 4 };
  s = applyResult(s, { ok: false, item: 'x' }, at(0));
  assert.equal(s.stage, 2);
  assert.equal(s.wrong, 1);
  assert.equal(s.streak, 0);
  assert.equal(s.due_at.getTime(), T0 + DAY);
  assert.equal(s.last_wrong_at.getTime(), T0);
  s = applyResult(s, { ok: false, skipped: true }, at(1000));
  assert.equal(s.stage, 0);
  assert.equal(s.skipped, 1);
  assert.equal(s.wrong, 1);
});

test('right soon after wrong is shaky until three right in a row', () => {
  let s = applyResult(emptyState('k'), { ok: false }, at(0));
  s = applyResult(s, { ok: true }, at(DAY));
  assert.equal(s.shaky, true);
  s = applyResult(s, { ok: true }, at(2 * DAY));
  assert.equal(s.shaky, true);
  s = applyResult(s, { ok: true }, at(3 * DAY));
  assert.equal(s.shaky, false);
  const late = applyResult(applyResult(emptyState('k'), { ok: false }, at(0)), { ok: true }, at(10 * DAY));
  assert.equal(late.shaky, false, 'a week later it is not shaky');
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
  assert.equal(out.get('b').stage, 1);
  assert.throws(() => applyResult(emptyState('x'), { ok: true }), /at/);
});

// ------------------------------------------------------------------------------------------------ Mock B selection

const { selectRevision, conceptPriority } = require('../src/services/english/revision.logic');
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
    [strong, { ...emptyState(strong), seen: 20, correct: 20, mastery: 1, level: 3, due_at: new Date(T0 + 60 * DAY), last_seen_at: new Date(T0 + 29 * DAY) }],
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
