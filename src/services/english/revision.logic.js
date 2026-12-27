'use strict';

/**
 * English memory engine — pure functions (docs/ENGLISH_LEARNING_IMPROVEMENT_PLAN.md §4). No database, no Date.now():
 * the caller passes `at`. One state per student × skill (db/english/skills.js joins concepts that are one skill).
 * Days are Indian calendar days.
 *
 * Schedule: the next review comes after GAPS[stage] days: 1, 3, 7, 15, 30, then every 60.
 * - Right on or after the due day: move to the next gap (further, when the real gap was longer than planned).
 * - Right before the due day: nothing moves, so extra practice neither rushes nor postpones the review.
 * - Wrong or skipped: due tomorrow, whatever follows that day; the gap falls back to 1 day (3 from stage 3 up).
 *
 * Evidence, for memoryState:
 * - right_days    days with a right answer and none wrong; written_days: those with a right answer written without options
 * - gap           the longest review gap passed since the last wrong answer, in days
 *
 * `level` (1–3) only chooses how hard the next questions are; it says nothing about memory.
 */

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const IST = 330 * 60 * 1000;
const GAPS = [1, 3, 7, 15, 30, 60]; // days, by stage
const MAX_STAGE = GAPS.length - 1;
const RECENT = 10;
const HISTORY = 50;
const SHAKY_WINDOW = 7 * DAY;
const SHAKY_CLEAR = 3;
const WEAK_BELOW = 0.6;
const STRONG = { days: 3, gap: 7, written: 1 };
const MASTERED = { days: 5, gap: 30, written: 2 };

/** Days since 1970-01-01 in India (UTC+5:30), and the moment such a day starts. */
const dayOf = (d) => Math.floor((new Date(d).getTime() + IST) / DAY);
const startOfDay = (day) => new Date(day * DAY - IST);

function emptyState(concept) {
  return {
    concept,
    stage: 0,
    step_day: null, // the day the current gap started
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
    last_concept: null, // the concept of the skill answered last: the lesson to link to
    shaky: false,
    mastery: 0,
    level: 1,
    right_days: 0,
    written_days: 0,
    gap: 0,
    day: null, // today's tally: { d, right, wrong, written }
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

/** A new state for a finished lesson: nothing answered yet, first review tomorrow. An existing schedule is kept. */
function scheduleLesson(state, concept, at) {
  if (state && (state.seen || state.due_at)) return state;
  const today = dayOf(at);
  return { ...emptyState(concept), ...state, step_day: today, due_at: startOfDay(today + GAPS[0]) };
}

/**
 * The state after one graded item. `result`: { ok, skipped, item, written, concept }; `written` = answered without
 * options to choose from. Returns a new object; the input is untouched.
 */
function applyResult(state, { ok, skipped = false, item = null, written = false, concept = null }, at) {
  const now = time(at);
  if (now == null || Number.isNaN(now)) throw new TypeError('applyResult: `at` is required');
  const s = { ...emptyState(state?.concept), ...state };
  const today = dayOf(now);
  const day = s.day?.d === today ? { ...s.day } : { d: today, right: 0, wrong: 0, written: false };
  // States saved before the 2026-12 schedule have no step_day and could be at stage 6.
  if (s.step_day == null) s.step_day = s.last_seen_at ? dayOf(s.last_seen_at) : today;
  s.stage = Math.min(s.stage || 0, MAX_STAGE);
  s.recent = [...(s.recent || []), ok ? 1 : 0].slice(-RECENT);
  s.item_history = [...(s.item_history || []), { item, at: new Date(now), ok: Boolean(ok) }].slice(-HISTORY);
  s.seen += 1;

  if (ok) {
    const lastWrong = time(s.last_wrong_at);
    s.correct += 1;
    s.streak += 1;
    if (lastWrong != null && now - lastWrong <= SHAKY_WINDOW && s.streak < SHAKY_CLEAR) s.shaky = true;
    if (s.streak >= SHAKY_CLEAR) s.shaky = false;
    if (!day.wrong) {
      if (!day.right) s.right_days += 1;
      if (written && !day.written) {
        s.written_days += 1;
        day.written = true;
      }
      if (!s.due_at) {
        s.step_day = today;
        s.due_at = startOfDay(today + GAPS[0]);
      } else if (dayOf(s.due_at) <= today) {
        const gap = today - s.step_day;
        s.stage = Math.min(MAX_STAGE, Math.max(s.stage + 1, GAPS.filter((g) => g <= gap).length));
        s.gap = Math.max(s.gap, gap);
        s.step_day = today;
        s.due_at = startOfDay(today + GAPS[s.stage]);
      }
    }
    day.right += 1;
  } else {
    if (skipped) s.skipped += 1;
    else s.wrong += 1;
    s.streak = 0;
    if (!day.wrong) {
      // The first miss of the day: the day no longer counts as right, and the gap falls back once.
      if (day.right) s.right_days = Math.max(0, s.right_days - 1);
      if (day.written) s.written_days = Math.max(0, s.written_days - 1);
      day.written = false;
      s.stage = s.stage >= 3 ? 1 : 0;
    }
    s.gap = 0;
    s.step_day = today;
    s.due_at = startOfDay(today + 1);
    s.last_wrong_at = new Date(now);
    day.wrong += 1;
  }
  s.day = day;
  s.last_seen_at = new Date(now);
  if (concept) s.last_concept = concept;
  s.mastery = mastery(s.recent);
  s.level = levelOf(s.mastery, s.seen);
  return s;
}

/**
 * What the student remembers, from answers only (never from finished lessons). First match wins:
 * new → weak → due → mastered → strong → learning.
 */
function memoryState(state, now) {
  if (!state?.seen) return 'new';
  if (!state.streak || (state.mastery || 0) < WEAK_BELOW) return 'weak';
  if (state.due_at && time(state.due_at) <= time(now)) return 'due';
  const passed = (rule) => (state.right_days || 0) >= rule.days && (state.gap || 0) >= rule.gap && (state.written_days || 0) >= rule.written;
  if (passed(MASTERED)) return 'mastered';
  if (passed(STRONG)) return 'strong';
  return 'learning';
}

/** Apply a quiz's results (in order) to the states they touch. `states`: Map skill → state; `keyOf`: concept → skill. */
function applyResults(states, results, at, keyOf = (c) => c) {
  const out = new Map(states);
  for (const r of results) {
    const key = keyOf(r.concept);
    const prev = out.get(key) || emptyState(key);
    out.set(key, applyResult(prev, { ok: r.correct, skipped: r.skipped, item: r.itemId, written: r.written, concept: r.concept }, at));
  }
  return out;
}

/**
 * States worked out again from saved history. `events`: { at, concept, lesson: true } for a finished lesson, or
 * { at, concept, correct, skipped, written, itemId } for an answer, in any order. Returns a Map skill → state.
 */
function replay(events, keyOf = (c) => c) {
  let states = new Map();
  for (const e of [...events].sort((a, b) => time(a.at) - time(b.at))) {
    if (e.lesson) states.set(keyOf(e.concept), scheduleLesson(states.get(keyOf(e.concept)), keyOf(e.concept), e.at));
    else states = applyResults(states, [e], e.at, keyOf);
  }
  return states;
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
  const due = time(state?.due_at);
  const overdue = due != null && due <= now ? clamp01((now - due) / DAY / 7) || 0.1 : 0;
  // Never practised: no mastery (weakness 1) and never seen (unseen 1); overdue only when its lesson was finished.
  if (!state?.seen) return W.overdue * overdue + W.weakness + W.unseen + (current ? W.current : 0);
  const recentWrong = time(state.last_wrong_at) != null && now - time(state.last_wrong_at) <= 7 * DAY ? 1 : 0;
  const skippedRate = state.seen ? clamp01(state.skipped / state.seen) : 0;
  const since = time(state.last_seen_at) == null ? 1 : clamp01((now - time(state.last_seen_at)) / DAY / 30);
  return W.overdue * overdue + W.recentWrong * recentWrong + W.skipped * skippedRate + W.weakness * (1 - (state.mastery || 0)) + W.unseen * since + (current ? W.current : 0);
}

const masteredNotDue = (state, now) => ['strong', 'mastered'].includes(memoryState(state, now));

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

/**
 * Earlier-topic questions for a lesson quiz or chapter test (plan §4), from lessons already studied: one per skill,
 * then a second round, and so on until there are `count`. First the weak or due skills this lesson needs, then other weak or due ones, then the rest it needs, then any.
 * pool: [{ item, partId }]; states: Map concept → state; needs: Set of skills; keyOf: concept → skill.
 */
function selectEarlier(pool, states, { count, needs = new Set(), now, rng = Math.random, keyOf = (c) => c } = {}) {
  const t = time(now);
  const bySkill = new Map();
  for (const e of pool) {
    const key = keyOf(e.item.concept);
    if (!bySkill.has(key)) bySkill.set(key, []);
    bySkill.get(key).push(e);
  }
  const ranked = [...bySkill].map(([key, entries]) => {
    const state = states.get(entries[0].item.concept);
    const urgent = ['weak', 'due'].includes(memoryState(state, t)) || (state?.due_at && time(state.due_at) <= t);
    const tier = (urgent ? 2 : 0) + (needs.has(key) ? 1 : 0);
    return { entries, state, tier, order: conceptPriority(state, { now: t }) + rng() * 0.5 };
  }).sort((a, b) => b.tier - a.tier || b.order - a.order);
  const queues = ranked.map(({ entries, state }) => {
    const recent = new Set((state?.item_history || []).filter((h) => t - time(h.at) <= RECENT_ITEM_WINDOW).map((h) => h.item));
    const cost = (e) => (recent.has(e.item.id) ? 10 : 0) + Math.abs(e.item.difficulty - (state?.level || 1)) + rng() * 0.5;
    return entries.map((e) => ({ e, c: cost(e) })).sort((a, b) => a.c - b.c).map(({ e }) => e);
  });
  const picked = [];
  for (let round = 0; picked.length < count && queues.some((q) => q.length > round); round += 1) {
    for (const q of queues) if (q[round] && picked.length < count) picked.push(q[round]);
  }
  return picked;
}

module.exports = {
  selectRevision, selectEarlier, conceptPriority, scheduleLesson, applyResult, applyResults, replay, memoryState, emptyState,
  mastery, levelOf, dayOf, startOfDay, GAPS, MAX_STAGE, RECENT, HISTORY, STRONG, MASTERED, DAY, HOUR,
};
