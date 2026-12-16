'use strict';

/**
 * English Book learning engine — pure functions (roadmap §8). No database, no Date.now(): the caller passes `at`.
 *
 * A concept state (one per student × concept) changes after every graded item:
 * - correct: streak + 1; stage + 1 (once per 12 h, so ten right answers in one quiz do not jump ten stages);
 *   due = at + INTERVALS[stage] days.
 * - wrong or skipped: stage − 2 (not below 0), due tomorrow, streak 0, last_wrong_at = at.
 * - shaky: right within 7 days of a wrong → flagged, and the stage rises by at most 1 until 3 right in a row.
 * - mastery: accuracy of the last 10 answers, recent ones weighted more. Level (1 beginner, 2 intermediate,
 *   3 advanced) is earned by results: < 0.6 → 1; < 0.85 or fewer than 8 answers → 2; else 3.
 */

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const INTERVALS = [1, 2, 4, 7, 15, 30, 60]; // days, by stage
const MAX_STAGE = INTERVALS.length - 1;
const RECENT = 10;
const HISTORY = 50;
const STAGE_UP_GAP = 12 * HOUR;
const SHAKY_WINDOW = 7 * DAY;
const SHAKY_CLEAR = 3;

function emptyState(concept) {
  return {
    concept,
    stage: 0,
    due_at: null,
    seen: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    streak: 0,
    recent: [],
    item_history: [],
    last_seen_at: null,
    last_wrong_at: null,
    shaky: false,
    mastery: 0,
    level: 1,
  };
}

/** Weighted accuracy of `recent` (1 = right, 0 = wrong / skipped): the newest answer weighs most. */
function mastery(recent) {
  if (!recent.length) return 0;
  let num = 0;
  let den = 0;
  recent.forEach((v, i) => {
    const w = i + 1;
    num += w * v;
    den += w;
  });
  return Math.round((num / den) * 1000) / 1000;
}

function levelOf(m, answers) {
  if (m < 0.6) return 1;
  if (m < 0.85 || answers < 8) return 2;
  return 3;
}

const time = (d) => (d ? new Date(d).getTime() : null);

/** The state after one graded item. `result`: { ok, skipped, item }. Returns a new object; the input is untouched. */
function applyResult(state, { ok, skipped = false, item = null }, at) {
  const now = time(at);
  if (now == null || Number.isNaN(now)) throw new TypeError('applyResult: `at` is required');
  const s = { ...emptyState(state?.concept), ...state };
  s.recent = [...(s.recent || []), ok ? 1 : 0].slice(-RECENT);
  s.item_history = [...(s.item_history || []), { item, at: new Date(now), ok: Boolean(ok) }].slice(-HISTORY);
  s.seen += 1;

  const lastSeen = time(s.last_seen_at);
  const lastWrong = time(s.last_wrong_at);
  if (ok) {
    s.correct += 1;
    s.streak += 1;
    if (lastWrong != null && now - lastWrong <= SHAKY_WINDOW && s.streak < SHAKY_CLEAR) s.shaky = true;
    if (s.streak >= SHAKY_CLEAR) s.shaky = false;
    const firstToday = lastSeen == null || now - lastSeen >= STAGE_UP_GAP;
    if (firstToday) s.stage = Math.min(s.stage + 1, MAX_STAGE);
    s.due_at = new Date(now + INTERVALS[s.stage] * DAY);
  } else {
    if (skipped) s.skipped += 1;
    else s.wrong += 1;
    s.streak = 0;
    s.stage = Math.max(0, s.stage - 2);
    s.due_at = new Date(now + DAY);
    s.last_wrong_at = new Date(now);
  }
  s.last_seen_at = new Date(now);
  s.mastery = mastery(s.recent);
  s.level = levelOf(s.mastery, s.seen);
  return s;
}

/** Apply a quiz's results (in order) to the states they touch. `states`: Map concept → state. Returns a new Map. */
function applyResults(states, results, at) {
  const out = new Map(states);
  for (const r of results) {
    const prev = out.get(r.concept) || emptyState(r.concept);
    out.set(r.concept, applyResult(prev, { ok: r.correct, skipped: r.skipped, item: r.itemId }, at));
  }
  return out;
}

module.exports = { INTERVALS, MAX_STAGE, RECENT, HISTORY, emptyState, applyResult, applyResults, mastery, levelOf, DAY, HOUR };
