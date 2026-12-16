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

// ------------------------------------------------------------------------------------------------ Mock B selection

const W = { overdue: 3, recentWrong: 3, skipped: 1.5, weakness: 2, unseen: 1, current: 1 };
const KEEP_SHARE = 0.1; // mastered, not-due concepts still get ~10 % of the slots
const PER_CONCEPT = 3;
const MIN_TYPES = 3;
const CURRENT_SHARE = 0.3;
const RECENT_ITEM_WINDOW = 7 * DAY;

const clamp01 = (x) => Math.max(0, Math.min(1, x));

/** Priority of one concept for revision (§8). `state` may be undefined (never practised). */
function conceptPriority(state, { now, current = false }) {
  // Never practised: no mastery (weakness 1) and never seen (unseen 1); nothing is overdue yet.
  if (!state || !state.seen) return W.weakness + W.unseen + (current ? W.current : 0);
  const due = time(state.due_at);
  const overdue = due != null && due <= now ? clamp01((now - due) / DAY / 7) || 0.1 : 0;
  const recentWrong = time(state.last_wrong_at) != null && now - time(state.last_wrong_at) <= 7 * DAY ? 1 : 0;
  const skippedRate = state.seen ? clamp01(state.skipped / state.seen) : 0;
  const since = time(state.last_seen_at) == null ? 1 : clamp01((now - time(state.last_seen_at)) / DAY / 30);
  return W.overdue * overdue + W.recentWrong * recentWrong + W.skipped * skippedRate + W.weakness * (1 - (state.mastery || 0)) + W.unseen * since + (current ? W.current : 0);
}

const masteredNotDue = (state, now) => Boolean(state && state.level === 3 && time(state.due_at) != null && time(state.due_at) > now);

function weightedPick(entries, rng) {
  const total = entries.reduce((sum, e) => sum + e.weight, 0);
  let r = rng() * total;
  for (const e of entries) {
    r -= e.weight;
    if (r <= 0) return e;
  }
  return entries[entries.length - 1];
}

/**
 * Pick a cumulative revision set (Mock B, §8). Pure.
 * pool: [{ item, partId, chapterId }] — items of parts the student completed or quizzed, plus the current part.
 * states: Map concept → concept state. Options: size (20), currentChapter, currentPart, now, rng.
 * Returns [{ item, partId, chapterId, concept, priority }] in a mixed order.
 */
function selectRevision(pool, states, { size = 20, currentChapter = null, currentPart = null, now, rng = Math.random } = {}) {
  const t = time(now);
  if (t == null) throw new TypeError('selectRevision: `now` is required');
  const n = Math.min(size, pool.length);
  if (!n) return [];

  // Per concept: its candidates, what the student saw recently, the type they met last.
  const byConcept = new Map();
  for (const entry of pool) {
    const c = entry.item.concept;
    if (!byConcept.has(c)) byConcept.set(c, []);
    byConcept.get(c).push(entry);
  }
  const typeOf = new Map(pool.map((e) => [e.item.id, e.item.type]));
  const concepts = [...byConcept.keys()].map((concept) => {
    const state = states.get(concept);
    const history = state?.item_history || [];
    const recent = new Set(history.filter((h) => t - time(h.at) <= RECENT_ITEM_WINDOW).map((h) => h.item));
    const lastType = history.length ? typeOf.get(history[history.length - 1].item) || null : null;
    const current = byConcept.get(concept).some((e) => e.partId === currentPart || (currentChapter && e.chapterId === currentChapter));
    return {
      concept,
      state,
      recent,
      lastType,
      level: state?.level || 1,
      keep: masteredNotDue(state, t),
      priority: Math.round(conceptPriority(state, { now: t, current }) * 1000) / 1000,
      left: [...byConcept.get(concept)],
      taken: 0,
    };
  });

  const picked = [];
  const pickFrom = (c) => {
    const usedTypes = new Set(picked.filter((p) => p.concept === c.concept).map((p) => p.item.type));
    const avoidType = usedTypes.size ? usedTypes : new Set(c.lastType ? [c.lastType] : []);
    const score = (e) =>
      // Seen this week weighs most, then repeating a type, then distance from the concept's level.
      (c.recent.has(e.item.id) ? 10 : 0) + (avoidType.has(e.item.type) ? 2 : 0) + Math.abs(e.item.difficulty - c.level) + rng() * 0.5;
    c.left.sort((a, b) => score(a) - score(b));
    const entry = c.left.shift();
    c.taken += 1;
    picked.push({ ...entry, concept: c.concept, priority: c.priority });
  };
  const fill = (group, slots) => {
    let added = 0;
    while (added < slots) {
      const open = group.filter((c) => c.left.length && c.taken < PER_CONCEPT);
      if (!open.length) break;
      pickFrom(weightedPick(open.map((c) => ({ ...c, weight: c.priority + 0.1, ref: c })), rng).ref);
      added += 1;
    }
    return added;
  };

  const keep = concepts.filter((c) => c.keep);
  const main = concepts.filter((c) => !c.keep);
  const keepSlots = keep.length ? Math.max(1, Math.round(n * KEEP_SHARE)) : 0;
  fill(keep, Math.min(keepSlots, n));
  fill(main, n - picked.length);
  if (picked.length < n) fill(concepts, n - picked.length); // top up from anything left
  if (picked.length < n) {
    // Few concepts in the pool: relax the per-concept cap.
    const rest = concepts.flatMap((c) => c.left.map((e) => ({ ...e, concept: c.concept, priority: c.priority })));
    picked.push(...rest.sort((a, b) => b.priority - a.priority).slice(0, n - picked.length));
  }

  const unused = () => {
    const ids = new Set(picked.map((p) => p.item.id));
    return pool.filter((e) => !ids.has(e.item.id));
  };
  const lowest = (filter) => picked.reduce((low, p, i) => (filter(p) && (low < 0 || p.priority < picked[low].priority) ? i : low), -1);
  const prio = new Map(concepts.map((c) => [c.concept, c.priority]));

  // ≥ 30 % from the current chapter, when there is one and it has items.
  if (currentChapter) {
    const need = Math.ceil(n * CURRENT_SHARE);
    const isCurrent = (p) => p.chapterId === currentChapter;
    const spare = unused().filter(isCurrent);
    while (picked.filter(isCurrent).length < need && spare.length) {
      const out = lowest((p) => !isCurrent(p));
      if (out < 0) break;
      const e = spare.shift();
      picked[out] = { ...e, concept: e.item.concept, priority: prio.get(e.item.concept) };
    }
  }

  // ≥ 3 item types when the pool has them.
  const poolTypes = new Set(pool.map((e) => e.item.type));
  const goal = Math.min(MIN_TYPES, poolTypes.size, n);
  let guard = 0;
  while (new Set(picked.map((p) => p.item.type)).size < goal && guard < 10) {
    guard += 1;
    const have = new Set(picked.map((p) => p.item.type));
    const counts = new Map();
    for (const p of picked) counts.set(p.item.type, (counts.get(p.item.type) || 0) + 1);
    const commonest = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
    const e = unused().find((u) => !have.has(u.item.type));
    if (!e) break;
    const keepCurrent = currentChapter ? (p) => p.item.type === commonest && p.chapterId !== currentChapter : (p) => p.item.type === commonest;
    let out = lowest(keepCurrent);
    if (out < 0) out = lowest((p) => p.item.type === commonest);
    picked[out] = { ...e, concept: e.item.concept, priority: prio.get(e.item.concept) };
  }

  // Mixed order, easier items a little earlier.
  return picked
    .map((p) => ({ p, key: p.item.difficulty + rng() * 1.5 }))
    .sort((a, b) => a.key - b.key)
    .map(({ p }) => p);
}

module.exports = { selectRevision, conceptPriority, INTERVALS, MAX_STAGE, RECENT, HISTORY, emptyState, applyResult, applyResults, mastery, levelOf, DAY, HOUR };
