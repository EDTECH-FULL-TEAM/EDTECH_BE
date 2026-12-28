'use strict';

/**
 * Learning games: chooses a round and hands it out as a signed practice quiz (quiz.service), so checking, memory,
 * the mistake notebook and the result page are the ones every quiz uses.
 *
 * What a signed-in student gets: questions they got wrong and have not put right come first, then weak and due topics
 * of lessons they have studied (revision.logic). A guest, or a student with few lessons, starts from the first lessons.
 */

const { EnglishAttempt, EnglishMistake } = require('../../models');
const content = require('./content');
const memory = require('./memory.service');
const quiz = require('./quiz.service');
const { toPublic, arrange } = require('./grading');
const { selectRevision, memoryState, dayOf } = require('./revision.logic');
const { GAMES, playItem, fits } = require('./games.logic');
const { VERBS, TRANSFORMS, STORIES } = require('../../../db/english/games');
const { POS_ITEMS } = require('../../../db/english/games/pos');
const pos = require('./pos.service');

const MIN_POOL = 60; // enough questions for a few different rounds
const REPEAT_SHARE = 0.4; // of a round: earlier mistakes
const RECENT_ROUNDS = 6;
const CHAINS_IN_ROUND = 4;
const STORIES_IN_ROUND = 2;

const byId = new Map(GAMES.map((g) => [g.id, g]));

function shuffle(list, rng) {
  return list.map((x) => [rng(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
}

/** Questions seen in the last rounds of this game, newest round first. */
async function recentIds(userId, game) {
  // A story or chain comes back only after all the others.
  const rounds = { story: Math.ceil(STORIES.length / STORIES_IN_ROUND), change: Math.ceil(TRANSFORMS.length / CHAINS_IN_ROUND) }[game] || RECENT_ROUNDS;
  const docs = await EnglishAttempt.find({ user_id: userId, kind: 'game', game }, { 'items.id': 1 }).sort({ submitted_at: -1 }).limit(rounds).lean();
  return docs.flatMap((d) => d.items.map((it) => it.id));
}

async function openMistakes(userId) {
  const docs = await EnglishMistake.find({ user_id: userId, source: 'quiz', resolved_at: null }, { item: 1 }).sort({ last_at: 1 }).limit(300).lean();
  return new Set(docs.map((d) => d.item));
}

/** Questions of studied lessons for this game; the next lessons in order are added while there are too few. */
function bookPool(game, studied, preview) {
  const order = content.readingOrder(preview);
  const pool = [];
  const add = (id) => {
    const hit = content.partWithItems(id);
    for (const item of hit.part.items) if (fits[game](item)) pool.push({ item, partId: id, chapterId: hit.chapter.id });
  };
  order.filter((id) => studied.has(id)).forEach(add);
  for (const id of order) {
    if (pool.length >= MIN_POOL) break;
    if (!studied.has(id)) add(id);
  }
  return pool;
}

function bookRound(game, { studied, states, wrong, exclude, now, rng, preview }) {
  const pool = bookPool(game.id, studied, preview);
  const again = shuffle(pool.filter((e) => wrong.has(e.item.id)), rng).slice(0, Math.round(game.size * REPEAT_SHARE));
  const used = new Set(again.map((e) => e.item.id));
  const fresh = pool.filter((e) => !used.has(e.item.id) && !exclude.has(e.item.id));
  const rest = fresh.length >= game.size - again.length ? fresh : pool.filter((e) => !used.has(e.item.id));
  const picked = selectRevision(rest, states, { size: game.size - again.length, now, rng });
  return [...again, ...picked].map((e) => e.item).sort((a, b) => a.difficulty - b.difficulty);
}

/** Verbs: earlier mistakes first, then ones not seen lately, common verbs before rare ones. */
function verbRound(game, { wrong, exclude, rng }) {
  const again = shuffle(VERBS.filter((v) => wrong.has(v.id)), rng).slice(0, Math.round(game.size * REPEAT_SHARE));
  const left = shuffle(VERBS.filter((v) => !again.includes(v)), rng).sort((a, b) => exclude.has(a.id) - exclude.has(b.id) || a.difficulty - b.difficulty);
  return shuffle([...again, ...left.slice(0, game.size - again.length)], rng);
}

/** Chains and stories: those whose rules the student has met; not played lately first, then the weakest topics. */
function setRound(sets, count, { studied, states, exclude, now, rng }) {
  const chapters = [...studied].map((id) => id.slice(0, 5)).sort();
  const reached = chapters.at(-1) || '';
  const open = sets.filter((s) => s.after <= reached || s.level === 1);
  // 0 = not played lately; otherwise the longer ago, the smaller (`exclude` has the newest round first).
  const order = [...exclude];
  const played = (s) => { const at = order.indexOf(s.items[0].id); return at < 0 ? 0 : order.length - at; };
  const weak = (s) => s.items.filter((it) => ['weak', 'due'].includes(memoryState(states.get(it.concept), now))).length;
  // Every open set played lately: a guest or a beginner moves on to the next level instead of repeating.
  const next = open.filter((s) => !played(s)).length >= count ? open : [...open, ...sets.filter((s) => !open.includes(s))];
  return shuffle(next, rng).sort((a, b) => played(a) - played(b) || weak(b) - weak(a) || a.level - b.level).slice(0, count).sort((a, b) => a.level - b.level);
}

async function startGame(id, { exclude = [], ...options } = {}, { userId = null, preview = false, rng = Math.random, now = Date.now() } = {}) {
  const game = byId.get(id);
  const [studied, wrong, recent] = userId ? await Promise.all([quiz.studiedParts(userId), openMistakes(userId), recentIds(userId, id)]) : [new Set(), new Set(), []];
  const at = new Date(now);
  const states = userId && id !== 'pos' ? await memory.statesFor(userId, [...content.load().concepts.keys()]) : new Map();
  const ctx = { studied, states, wrong, exclude: new Set([...exclude, ...recent]), now: at, rng, preview };

  let items;
  let extra = {};
  if (id === 'pos') {
    const round = pos.chooseRound(options, { size: game.size, wrong, recent: [...recent, ...exclude], profile: pos.profile(userId ? await pos.history(userId) : [], now), rng });
    items = round.items;
    extra = { setup: round.setup };
  } else if (id === 'forms') items = verbRound(game, ctx);
  else if (id === 'change') {
    const chains = setRound(TRANSFORMS, CHAINS_IN_ROUND, ctx);
    items = chains.flatMap((c) => c.items);
    extra = { chains: chains.map((c) => ({ start: c.start, steps: c.items.map((it) => it.id) })) };
  } else if (id === 'story') {
    const stories = setRound(STORIES, STORIES_IN_ROUND, ctx);
    items = stories.flatMap((s) => s.items);
    extra = { stories: stories.map((s) => ({ title: s.title, text: s.text, items: s.items.map((it) => it.id) })) };
  } else items = bookRound(game, ctx);

  const seed = quiz.newSeed();
  return {
    kind: 'game',
    game: id,
    title: game.title,
    mode: 'practice',
    ...extra,
    quizToken: quiz.signGame(id, items.map((it) => it.id), seed, now),
    items: items.map((it) => {
      const pub = toPublic(playItem(id, arrange(it, seed)), { rng });
      if (it.type !== 'change' || it.id.endsWith('-1')) return pub;
      return { ...pub, prompt: { bn: pub.prompt.bn } }; // the sentence to change is the last answer: sent when that is checked
    }),
  };
}

/** How many questions a game has in all. */
function totalOf(id, preview = false) {
  if (id === 'forms') return VERBS.length;
  if (id === 'pos') return POS_ITEMS.size;
  if (id === 'change') return TRANSFORMS.reduce((n, c) => n + c.items.length, 0);
  if (id === 'story') return STORIES.reduce((n, s) => n + s.items.length, 0);
  return content.readingOrder(preview).reduce((n, p) => n + content.partWithItems(p).part.items.filter(fits[id]).length, 0);
}

/** The games with, for a signed-in student, rounds played and whether one was played today. */
async function listGames(userId, { now = Date.now() } = {}) {
  const rows = userId
    ? await EnglishAttempt.aggregate([{ $match: { user_id: userId, kind: 'game' } }, { $group: { _id: '$game', rounds: { $sum: 1 }, last: { $max: '$submitted_at' } } }])
    : [];
  const mine = new Map(rows.map((r) => [r._id, r]));
  return {
    games: GAMES.map(({ id, title, goal, minutes, size }) => {
      const m = mine.get(id);
      return { id, title, goal, minutes, size, total: totalOf(id), rounds: m?.rounds || 0, today: Boolean(m && dayOf(m.last.getTime()) === dayOf(now)) };
    }),
  };
}

module.exports = { startGame, listGames };
