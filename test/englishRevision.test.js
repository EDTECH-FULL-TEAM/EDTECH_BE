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
