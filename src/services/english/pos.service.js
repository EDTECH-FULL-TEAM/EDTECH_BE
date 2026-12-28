'use strict';

/**
 * Parts of Speech Detective: what a student knows about each part of speech, and the round that follows from it.
 *
 * There is no tracker of its own. Every round is an ordinary attempt (EnglishAttempt), and each question in it keeps
 * "right>chosen" tags; the profile is worked out from those each time. The same schedule as the rest of the course
 * (revision.logic) decides when a part is due again: 1, 3, 7, 15 … days after a right day, tomorrow after a wrong one.
 */

const crypto = require('node:crypto');
const { EnglishAttempt, EnglishMistake } = require('../../models');
const { applyResult, memoryState, dayOf } = require('./revision.logic');
const content = require('./content');
const { POS_ITEMS, LABELS, PARTS, MODES, CONFUSED, pairKey } = require('../../../db/english/games/pos');

const FOCUS = ['weak', 'wrong', 'mixed'];
const ROUNDS = 60; // attempts read for the profile
const LEVEL_UP = { answers: 25, accuracy: 85 };
const WEAK_BELOW = 75;
const KNOWN = 0.8; // of a part's words in one round: the round counts as right for the schedule
const RECENT_WRONG = 10; // the last answers of a part that decide "weak now"
const SECONDS = { pos_name: 30, pos_tap: 35, pos_pair: 60, pos_label: 90 };
/** Share of each mode in a mixed round of 15, by level. */
const MIX = {
  1: { name: 5, find: 4, all: 2, break: 1, same: 2, trap: 1 },
  2: { name: 4, find: 3, all: 3, break: 2, same: 1, trap: 2 },
  3: { name: 4, find: 2, all: 3, break: 2, same: 2, trap: 2 },
  4: { name: 3, find: 2, all: 3, break: 3, same: 1, trap: 3 },
};
const SHORTEST = 5; // a round of earlier mistakes is filled up to this with similar questions
const BIG = { break: 6, same: 10, trap: 10 }; // questions in a round of one long mode

const ALL = [...POS_ITEMS.values()];
const baseOf = (label) => LABELS[label]?.base || label;
const percent = (right, total) => (total ? Math.round((right / total) * 100) : 0);
const shuffle = (list, rng) => list.map((x) => [rng(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const split = (tag) => tag.split('>');

/** The student's rounds, oldest first: [{ at, items: [{ id, ok, skipped, tags }] }]. */
async function history(userId, filter = {}) {
  const docs = await EnglishAttempt.find({ user_id: userId, kind: 'game', game: 'pos', ...filter }, { submitted_at: 1, 'items.id': 1, 'items.ok': 1, 'items.skipped': 1, 'items.tags': 1 })
    .sort({ submitted_at: -1 }).limit(ROUNDS).lean();
  return docs.reverse().map((d) => ({ at: d.submitted_at, items: d.items }));
}
/** The rounds before this quiz: a second submit of the same quiz must not count the first one as history. */
async function historyBefore(userId, token) {
  if (!userId) return [];
  return history(userId, { token_hash: { $ne: crypto.createHash('sha256').update(String(token)).digest('hex') } });
}

/** Right and total per part, and how often one label was given for another. */
function count(tags) {
  const parts = new Map();
  const pairs = new Map();
  for (const tag of tags) {
    const [want, got] = split(tag);
    const row = parts.get(baseOf(want)) || { correct: 0, total: 0 };
    row.total += 1;
    row.correct += Number(want === got);
    parts.set(baseOf(want), row);
    if (want !== got && got !== '-') {
      const key = `${want}>${got}`;
      pairs.set(key, (pairs.get(key) || 0) + 1);
    }
  }
  return { parts, pairs };
}
const tagsOf = (rounds) => rounds.flatMap((r) => r.items.flatMap((it) => it.tags || []));

/** Mix-ups with both labels, the reason they differ and a lesson, most frequent first. */
function pairRows(pairs, limit = 3) {
  return [...pairs].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([key, times]) => {
    const [want, got] = split(key);
    const known = [pairKey(want, got), pairKey(baseOf(want), baseOf(got))].find((k) => CONFUSED[k]);
    return { want, got, times, ...(known && { bn: CONFUSED[known].bn, examples: CONFUSED[known].examples, lesson: lessonCard(CONFUSED[known].lesson) }) };
  });
}
function lessonCard(partId) {
  const hit = content.load().parts.get(partId);
  return hit ? { partId, title: hit.part.title } : null;
}

/** Everything the earlier rounds say: per part { correct, total, accuracy, recent, state }, mix-ups, and the level to play. */
function profile(rounds, now) {
  const at = new Date(now);
  const states = new Map();
  const lately = new Map();
  for (const round of rounds) {
    const tags = tagsOf([round]);
    for (const tag of tags) {
      const [want, got] = split(tag);
      lately.set(baseOf(want), [...(lately.get(baseOf(want)) || []), Number(want === got)].slice(-RECENT_WRONG));
    }
    // One result per part and round: a single slip among many words does not send the part back to the start.
    for (const [part, r] of count(tags).parts) states.set(part, applyResult(states.get(part) || { concept: part }, { ok: r.correct / r.total >= KNOWN }, round.at));
  }
  const { parts } = count(tagsOf(rounds));
  const rows = [...parts].map(([part, r]) => {
    const last = lately.get(part);
    const recent = percent(last.reduce((a, b) => a + b, 0), last.length);
    return { part, ...r, accuracy: percent(r.correct, r.total), recent, memory: memoryState(states.get(part), at), due: new Date(states.get(part).due_at) <= at };
  });
  // A mix-up counts while it is recent; twenty right answers later it is history.
  const { pairs } = count(tagsOf(rounds.slice(-8)));
  let level = 1;
  for (const l of [1, 2, 3]) {
    const tags = tagsOf(rounds.map((r) => ({ items: r.items.filter((it) => (POS_ITEMS.get(it.id)?.level || 0) >= l) }))).slice(-60);
    const right = tags.filter((t) => { const [a, b] = split(t); return a === b; }).length;
    if (tags.length < LEVEL_UP.answers || percent(right, tags.length) < LEVEL_UP.accuracy) break;
    level = l + 1;
  }
  return { rounds: rounds.length, level, rows, pairs, weak: rows.filter((r) => r.total >= 3 && r.recent < WEAK_BELOW).sort((a, b) => a.recent - b.recent).map((r) => r.part), due: rows.filter((r) => r.due).map((r) => r.part) };
}

/** The question asks about this mix-up: a word that is `want`, or the two side by side. */
const touches = (item, pair) => {
  const [want, got] = split(pair);
  if (item.mode === 'trap') return item.choices.includes(want) && item.choices.includes(got);
  return item.mode !== 'break' && item.parts.map(baseOf).includes(baseOf(want));
};

/**
 * A round. `options`: { parts, level, mode, focus, timed }; whatever is left out comes from the profile.
 * Order of preference: questions answered wrong before, the student's own mix-ups in new sentences, weak and due
 * parts, then the rest of the level with a few from the level below. One sentence is used once per round.
 */
function chooseRound({ parts = [], level = null, mode = null, focus = null, timed = false }, { size, wrong, recent, profile: p, rng }) {
  const at = level || p.level;
  const wanted = new Set(parts);
  const fits = (it) => (!mode || it.mode === mode)
    && (!wanted.size || (it.mode === 'break' ? it.parts.some((x) => wanted.has(x)) : it.parts.map(baseOf).some((x) => wanted.has(x) || (x === 'gerund' && wanted.has('n')) || (x === 'part' && wanted.has('adj')))));
  const mine = ALL.filter((it) => wrong.has(it.id) && fits(it) && (!level || it.level === level));
  const full = mode && BIG[mode] ? BIG[mode] : size;
  const n = focus === 'wrong' && mine.length ? Math.min(full, Math.max(mine.length, SHORTEST)) : full;
  const lastSeen = new Map([...recent].reverse().map((id, i) => [id, i + 1])); // newest round has the highest number
  const seenGroup = new Set(recent.slice(0, size * 2).map((id) => POS_ITEMS.get(id)?.group).filter(Boolean));
  const picked = [];
  const groups = new Set();
  const take = (it, why) => {
    if (picked.length >= n || !it || groups.has(it.group)) return false;
    groups.add(it.group);
    picked.push({ it, why });
    return true;
  };
  const takeFrom = (list, max, why) => {
    let left = max;
    for (const it of list) if (left > 0 && take(it, why)) left -= 1;
    return max - left;
  };
  const fresh = (list) => shuffle(list, rng).sort((a, b) => (lastSeen.get(a.id) || 0) - (lastSeen.get(b.id) || 0) || seenGroup.has(a.group) - seenGroup.has(b.group));

  const again = shuffle(mine, rng);
  const near = ALL.filter((it) => fits(it) && it.level <= at && it.level >= at - 1);
  // Too few sentences at this level for the choice made (interjections, say): the neighbouring levels join in, then all.
  let pool = [];
  for (const reach of [0, 1, 3]) {
    pool = ALL.filter((it) => fits(it) && Math.abs(it.level - at) <= reach);
    if (new Set(pool.map((it) => it.group)).size >= n) break;
  }

  takeFrom(again, focus === 'wrong' ? n : 3, 'again');
  if (focus !== 'mixed') {
    const pairs = [...p.pairs].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
    const few = focus ? 4 : 2;
    for (const pair of pairs) {
      const about = fresh(near.filter((it) => touches(it, pair)));
      takeFrom(about.filter((it) => it.mode === 'trap'), 1, 'pair');
      takeFrom(about.filter((it) => it.mode !== 'trap'), few - 1, 'pair');
    }
    const weak = [...new Set([...p.weak, ...p.due])].slice(0, 4);
    const share = focus ? n : 5; // weak only: the whole round
    for (let turn = 0, got = 0; weak.length && turn < share && got < share; turn += 1) {
      const part = weak[turn % weak.length];
      got += takeFrom(fresh(near.filter((it) => it.mode !== 'break' && it.parts.map(baseOf).includes(part))), 1, p.weak.includes(part) ? 'weak' : 'due');
    }
  }
  if (!mode && at > 1 && !level) takeFrom(fresh(ALL.filter((it) => fits(it) && it.level === at - 1)), 2, 'earlier');

  // The rest: the level's mix of modes, spread over the parts of speech.
  const asked = (part) => picked.filter(({ it }) => it.parts.map(baseOf).includes(part)).length;
  const spread = (list) => {
    const order = fresh(list);
    return order.sort((a, b) => (lastSeen.has(a.id) - lastSeen.has(b.id)) || (Math.min(...a.parts.map((x) => asked(baseOf(x)))) - Math.min(...b.parts.map((x) => asked(baseOf(x))))));
  };
  if (!mode) {
    for (const [m, share] of Object.entries(MIX[at])) {
      for (let left = share - picked.filter(({ it }) => it.mode === m).length; left > 0; left -= 1) {
        if (!takeFrom(spread(pool.filter((it) => it.mode === m && !groups.has(it.group))), 1, 'new')) break;
      }
    }
  }
  while (picked.length < n && takeFrom(spread(pool.filter((it) => !groups.has(it.group))), 1, 'new'));

  const heavy = { name: 0, find: 1, all: 2, same: 3, trap: 4, break: 5 };
  const chosen = shuffle(picked, rng).sort((a, b) => a.it.level - b.it.level || heavy[a.it.mode] - heavy[b.it.mode]);
  const why = {};
  for (const x of chosen) why[x.why] = (why[x.why] || 0) + 1;
  const items = chosen.map((x) => x.it);
  return {
    items,
    setup: { level: at, mode, parts, focus, why, seconds: timed ? items.reduce((s, it) => s + SECONDS[it.type], 0) : null },
  };
}

/** After a round: each part, strong and weak, mix-ups with the reason, mistakes put right, and what stayed in memory. */
function report(items, results, before, now) {
  const tags = results.flatMap((r) => r.tags || []);
  const { parts, pairs } = count(tags);
  const today = dayOf(now);
  const past = profile(before, now);
  const pastRow = new Map(past.rows.map((r) => [r.part, r]));
  const lastDay = new Map();
  for (const round of before) for (const tag of tagsOf([round])) lastDay.set(baseOf(split(tag)[0]), dayOf(round.at));
  const lastResult = new Map(before.flatMap((r) => r.items.map((it) => [it.id, it.ok])));

  const order = Object.keys(LABELS);
  const rows = [...parts].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])).map(([part, r]) => {
    const row = { part, ...r, accuracy: percent(r.correct, r.total) };
    const was = pastRow.get(part);
    if (was) row.before = was.accuracy;
    return row;
  });
  const strong = rows.filter((r) => r.total >= 2 && r.accuracy >= 85).map((r) => r.part);
  const weak = rows.filter((r) => r.accuracy < WEAK_BELOW).sort((a, b) => a.accuracy - b.accuracy).map((r) => r.part);
  const mixed = pairRows(pairs);
  // A mix-up of earlier rounds that did not happen in this one, although the word was asked.
  const cleared = [...past.pairs].filter(([key, times]) => {
    const [want] = split(key);
    return times >= 2 && !pairs.has(key) && tags.filter((t) => t === `${want}>${want}`).length >= 2 && !tags.some((t) => t.startsWith(`${want}>`) && t !== `${want}>${want}`);
  }).map(([key]) => { const [want, got] = split(key); return { want, got }; });
  const kept = rows.filter((r) => lastDay.has(r.part) && lastDay.get(r.part) < today).map((r) => ({ part: r.part, days: today - lastDay.get(r.part), accuracy: r.accuracy, before: r.before }));

  const lessons = [];
  const suggest = (card) => { if (card && !lessons.some((l) => l.partId === card.partId)) lessons.push(card); };
  mixed.forEach((m) => suggest(m.lesson));
  weak.forEach((part) => suggest(lessonCard(LABELS[part].lesson)));
  return {
    answers: { correct: tags.filter((t) => { const [a, b] = split(t); return a === b; }).length, total: tags.length },
    parts: rows, strong, weak, pairs: mixed, cleared,
    fixed: results.filter((r) => r.correct && lastResult.get(r.itemId) === false).length,
    kept,
    lessons: lessons.slice(0, 3),
    nextLevel: past.level,
  };
}

/** For the start screen: level, each part's accuracy, what is weak or due, and mix-ups. */
async function overview(userId, { now = Date.now() } = {}) {
  const [rounds, wrong] = userId
    ? await Promise.all([history(userId), EnglishMistake.countDocuments({ user_id: userId, source: 'quiz', resolved_at: null, item: /^G-[PWXY]-/ })])
    : [[], 0];
  const p = profile(rounds, now);
  const order = Object.keys(LABELS);
  return {
    rounds: p.rounds, level: p.level,
    parts: p.rows.sort((a, b) => order.indexOf(a.part) - order.indexOf(b.part)).map(({ part, correct, total, accuracy, recent, memory }) => ({ part, correct, total, accuracy, recent, memory })),
    weak: p.weak, due: p.due, pairs: pairRows(p.pairs), wrong,
  };
}

module.exports = { LABELS, PARTS, MODES, FOCUS, history, historyBefore, profile, chooseRound, report, overview, count };
