'use strict';

/**
 * English Book part quiz — Mock A (roadmap §8, P3-02).
 *
 * - createPartQuiz: 10–15 items, every item type the part has, easy → hard. For a signed-in student about 30 % come
 *   from earlier lessons they have studied (revision.logic.selectEarlier), marked `review`. With `recall`: 3 items to
 *   answer from memory right after the lesson, written ones first, as a test. Items the student saw in
 *   recent attempts (`exclude`, sent by the client) are avoided while enough others remain. Items go out through
 *   grading.toPublic (no answers) with a signed token listing their ids, the part and the mode.
 * - checkItem: "check answer" for one item — practice mode only, so a test cannot be answered by checking.
 * - submitQuiz: grades every item of the token (unanswered = skipped) and returns results, score and per-concept
 *   totals. For a signed-in student the attempt, concept states and mistakes are stored (attempt.service), and their
 *   last 2 attempts at the part count as recently seen.
 *
 * Options are shown in an order made from the token's seed (grading.arrange), the same for showing and grading.
 *
 * The token is the only state: a quiz survives a server restart, and checking / submitting can only ever touch the
 * items the server issued (no looking up answers to arbitrary items).
 */

const crypto = require('node:crypto');
const AppError = require('../../utils/AppError');
const { signToken, verifySignedToken } = require('../signedToken');
const content = require('./content');
const { gradeItem, toPublic, arrange, isWritten } = require('./grading');
const attempts = require('./attempt.service');
const memory = require('./memory.service');
const writing = require('./write.service');
const { selectRevision, selectEarlier } = require('./revision.logic');
const { buildSummary } = require('./summary.logic');
const games = require('./games.logic');
const { EnglishProgress, EnglishAttempt } = require('../../models');

const TOKEN_PURPOSE = 'english-part-quiz';
const TOKEN_TTL_SEC = 6 * 60 * 60;
const SIZE = { min: 10, max: 15, default: 12 };
const RECALL_SIZE = 3;
const EARLIER_SHARE = 0.3;
const REVISION_SIZE = { min: 10, max: 30, default: 20 };
const MODES = ['practice', 'test'];
const LESSON_KINDS = ['part', 'recall'];
/** Signs a game round (games.service.js): the same token as a quiz, so checking and submitting are shared. */
const signGame = (game, ids, seed, now) => signToken(TOKEN_PURPOSE, { k: 'game', g: game, p: null, m: 'practice', s: seed, q: ids }, TOKEN_TTL_SEC, now);
const newSeed = () => crypto.randomBytes(6).toString('base64url');

function shuffle(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Pure selection: `size` items, at least one of every type present, fresh items before recently seen ones,
 * then ordered by difficulty (random within a difficulty, so repeat attempts differ).
 */
function selectItems(items, { size = SIZE.default, exclude = [], rng = Math.random } = {}) {
  const n = Math.min(Math.max(size, 1), items.length);
  const seen = new Set(exclude);
  const fresh = shuffle(items.filter((it) => !seen.has(it.id)), rng);
  const stale = shuffle(items.filter((it) => seen.has(it.id)), rng);
  const ranked = [...fresh, ...stale]; // preference order
  const picked = new Set();
  // One of each type first, taking each type's most preferred item.
  for (const it of ranked) {
    if (picked.size >= n) break;
    if (![...picked].some((p) => p.type === it.type)) picked.add(it);
  }
  for (const it of ranked) {
    if (picked.size >= n) break;
    picked.add(it);
  }
  const order = new Map(ranked.map((it, i) => [it.id, i]));
  return [...picked].sort((a, b) => a.difficulty - b.difficulty || order.get(a.id) - order.get(b.id));
}

function partOrThrow(partId, preview) {
  const hit = content.partWithItems(partId);
  if (!hit || !content.visible(hit.chapter, preview)) throw AppError.notFound('PART_NOT_FOUND', 'This lesson is not available yet');
  return hit;
}

/** `RECALL_SIZE` items to answer from memory: different concepts first, written answers first, easy before hard. */
function selectRecall(items, { exclude = [], rng = Math.random } = {}) {
  const seen = new Set(exclude);
  const effort = (it) => (isWritten(it) ? 0 : it.type === 'order' ? 1 : 2);
  const left = shuffle(items, rng).sort((a, b) => effort(a) - effort(b) || seen.has(a.id) - seen.has(b.id) || a.difficulty - b.difficulty);
  const picked = [];
  while (picked.length < RECALL_SIZE && left.length) {
    const i = left.findIndex((it) => !picked.some((p) => p.concept === it.concept));
    picked.push(...left.splice(Math.max(i, 0), 1));
  }
  return picked;
}

/** Ids of the parts this student has finished or taken a quiz on. */
async function studiedParts(userId) {
  const [progressDoc, attempted] = await Promise.all([
    EnglishProgress.findOne({ user_id: userId }, { parts: 1 }).lean(),
    EnglishAttempt.distinct('part', { user_id: userId, part: { $ne: null } }),
  ]);
  const completed = Object.entries(progressDoc?.parts || {}).filter(([, v]) => v?.completedAt).map(([id]) => id);
  return new Set([...completed, ...attempted]);
}

/** Up to `count` questions from studied lessons that come before this one, on skills this lesson does not teach. */
async function earlierItems(userId, part, chapter, { count, preview, rng, now }) {
  const order = content.readingOrder(preview);
  const before = new Set(order.slice(0, Math.max(order.indexOf(part.id), 0)));
  const own = new Set(part.concepts.map(memory.skillOf));
  const pool = [];
  for (const id of await studiedParts(userId)) {
    if (!before.has(id)) continue;
    for (const item of content.partWithItems(id).part.items) if (!own.has(memory.skillOf(item.concept))) pool.push({ item, partId: id });
  }
  if (!pool.length) return [];
  const states = await memory.statesFor(userId, [...new Set(pool.map((e) => e.item.concept))]);
  return selectEarlier(pool, states, { count, needs: memory.needsOf(chapter.id), now: new Date(now), rng, keyOf: memory.skillOf });
}

async function createPartQuiz({ partId, mode = 'practice', size = SIZE.default, exclude = [], recall = false }, { preview = false, userId = null, rng = Math.random, now = Date.now() } = {}) {
  if (!MODES.includes(mode)) throw AppError.badRequest(`mode must be one of ${MODES.join(', ')}`);
  const { part, chapter } = partOrThrow(partId, preview);
  if (userId) exclude = [...new Set([...exclude, ...(await attempts.recentItemIds(userId, part.id))])];
  const n = Math.min(Math.max(size, SIZE.min), SIZE.max);
  const earlier = userId && !recall ? await earlierItems(userId, part, chapter, { count: Math.round(n * EARLIER_SHARE), preview, rng, now }) : [];
  const own = recall ? selectRecall(part.items, { exclude, rng }) : selectItems(part.items, { size: n - earlier.length, exclude, rng });
  const from = new Map(earlier.map((e) => [e.item.id, e.partId]));
  // The lesson's own questions first, with the earlier ones spread evenly between them.
  const chosen = [...own];
  const step = own.length / (earlier.length + 1);
  earlier.forEach((e, i) => chosen.splice(Math.round(step * (i + 1)) + i, 0, e.item));
  const kind = recall ? 'recall' : 'part';
  if (recall) mode = 'test';
  const seed = newSeed();
  return {
    kind,
    partId: part.id,
    chapterId: chapter.id,
    title: part.title,
    mode,
    quizToken: signToken(TOKEN_PURPOSE, { k: kind, p: part.id, m: mode, s: seed, q: chosen.map((it) => it.id) }, TOKEN_TTL_SEC, now),
    items: chosen.map((it) => ({ ...toPublic(arrange(it, seed), { rng }), ...(from.has(it.id) && { review: true, partId: from.get(it.id) }) })),
  };
}

/** The issued quiz behind a token, with its items (items removed from the content since are dropped). */
function issued(quizToken, now) {
  const t = verifySignedToken(TOKEN_PURPOSE, quizToken, now);
  const kind = t?.k || 'part';
  const valid = t && Array.isArray(t.q) && MODES.includes(t.m) && ((LESSON_KINDS.includes(kind) && typeof t.p === 'string') || kind === 'revision' || (kind === 'game' && games.isGame(t.g)));
  if (!valid) throw new AppError(403, 'QUIZ_TOKEN_INVALID', 'This quiz has expired or was not issued by the server. Start a new quiz.');
  const hits = t.q.map(games.findItem).filter(Boolean); // items removed from the content since are dropped
  return {
    token: quizToken,
    kind,
    partId: LESSON_KINDS.includes(kind) ? t.p : null,
    chapterId: LESSON_KINDS.includes(kind) ? content.partWithItems(t.p)?.chapter.id || null : null,
    mode: t.m,
    game: kind === 'game' ? t.g : null,
    items: hits.map((h) => games.playItem(t.g, arrange(h.item, t.s))), // tokens issued before the seed existed keep the written order
    partOf: new Map(hits.filter((h) => h.part).map((h) => [h.item.id, h.part.id])),
  };
}

/** Result summary (summary.logic) with lesson links: the part the item came from when it teaches the concept, else
 * the first visible part that does. */
function summaryFor(quiz, results, { before, after, preview, now }) {
  const chapterOf = new Map();
  const partOf = quiz.partOf || new Map();
  const c = content.load();
  for (const partId of new Set([...partOf.values(), ...[...c.conceptParts.values()].flat()])) {
    const hit = c.parts.get(partId);
    if (hit) chapterOf.set(partId, hit.chapter.id);
  }
  const teaches = (partId, concept) => Boolean(c.parts.get(partId)?.part.concepts.includes(concept));
  const lessonOf = (concept, parts) =>
    parts.find((p) => teaches(p, concept)) ||
    (c.conceptParts.get(concept) || []).find((p) => content.visible(c.parts.get(p)?.chapter, preview)) ||
    parts[0] ||
    null;
  return buildSummary({ results, partOf, chapterOf, concept: content.conceptCard, lessonOf, before, after, now });
}

/**
 * Mock B: a cumulative revision set over every part the student completed or quizzed (plus the part they are on),
 * weakest and most overdue concepts first (revision.logic.selectRevision). Signed-in students only.
 */
async function createRevisionQuiz({ mode = 'test', size = REVISION_SIZE.default, chapterId = null, partId = null, concepts: only = null }, { userId, preview = false, rng = Math.random, now = Date.now() } = {}) {
  if (!userId) throw new AppError(401, 'AUTH_REQUIRED', 'Sign in to take a revision test');
  const partIds = new Set([...(await studiedParts(userId)), ...(partId ? [partId] : [])]);
  const wanted = only?.length ? new Set(only.map(memory.skillOf)) : null;
  const poolOf = (ids) => {
    const out = [];
    for (const id of ids) {
      const hit = content.partWithItems(id);
      if (!hit || !content.visible(hit.chapter, preview)) continue;
      for (const item of hit.part.items) if (!wanted || wanted.has(memory.skillOf(item.concept))) out.push({ item, partId: hit.part.id, chapterId: hit.chapter.id });
    }
    return out;
  };
  let pool = poolOf(partIds);
  // A chosen topic met only while writing (its lesson never opened) can still be practised.
  if (!pool.length && wanted) pool = poolOf(content.readingOrder(preview));
  if (!pool.length) throw AppError.unprocessable('NOTHING_TO_REVISE', 'Finish a lesson or take a lesson quiz first; revision draws from what you have studied');
  const concepts = [...new Set(pool.map((e) => e.item.concept))];
  const states = await memory.statesFor(userId, concepts);
  const n = Math.min(Math.max(size, REVISION_SIZE.min), REVISION_SIZE.max);
  const chosen = selectRevision(pool, states, { size: n, currentChapter: chapterId, currentPart: partId, now: new Date(now), rng });
  const seed = newSeed();
  return {
    kind: 'revision',
    mode,
    parts: [...new Set(chosen.map((c) => c.partId))],
    quizToken: signToken(TOKEN_PURPOSE, { k: 'revision', p: null, m: mode, s: seed, q: chosen.map((c) => c.item.id) }, TOKEN_TTL_SEC, now),
    items: chosen.map((c) => ({ ...toPublic(arrange(c.item, seed), { rng }), partId: c.partId })),
  };
}

function checkItem({ quizToken, itemId, response }, { now = Date.now() } = {}) {
  const quiz = issued(quizToken, now);
  if (quiz.mode !== 'practice') throw new AppError(403, 'CHECK_NOT_ALLOWED', 'Answers are shown after a test is submitted');
  const item = quiz.items.find((it) => it.id === itemId);
  if (!item) throw new AppError(403, 'ITEM_NOT_IN_QUIZ', 'This question is not part of this quiz');
  const rule = quiz.game === 'detective' ? games.ruleChoices(quiz.items, item) : null;
  return { ...gradeItem(item, response), ...(rule && { rule }) };
}

async function submitQuiz({ quizToken, responses = [] }, { userId = null, preview = false, now = Date.now() } = {}) {
  const quiz = issued(quizToken, now);
  const allowed = new Set(quiz.items.map((it) => it.id));
  const given = new Map();
  for (const r of responses) {
    if (!allowed.has(r.itemId)) throw new AppError(403, 'ITEM_NOT_IN_QUIZ', 'Answers include questions that are not part of this quiz');
    given.set(r.itemId, r.response);
  }
  const results = quiz.items.map((it) => gradeItem(it, given.get(it.id)));
  const correct = results.filter((r) => r.correct).length;
  const skipped = results.filter((r) => r.skipped).length;
  const unsure = results.filter((r) => r.unsure).length; // may be right: left out of the percentage
  const total = results.length;
  const counted = total - unsure;

  const score = { total, correct, wrong: counted - correct - skipped, skipped, unsure, percent: counted ? Math.round((correct / counted) * 100) : 0 };
  const graded = { results, score };
  const summarize = (before = new Map(), after = new Map()) => summaryFor(quiz, results, { before, after, preview, now });
  const saved = userId ? await attempts.recordPartAttempt(userId, quiz, graded, given, new Date(now), { summarize }) : null;
  const summary = saved?.summary || summarize();
  // Mistakes in a sentence of the student's own (the end of a story) belong to their own rules, not to the question's.
  const own = saved && !saved.duplicate ? results.flatMap((r) => (r.type === 'free' && r.feedback?.errors.length ? [r] : [])) : [];
  for (const r of own) await writing.recordLearning(userId, { original: given.get(r.itemId).text, errors: r.feedback.errors.map((e) => ({ ...e, severity: 'error' })) }, new Date(now), preview);
  return {
    kind: quiz.kind,
    ...(quiz.game && { game: quiz.game }),
    partId: quiz.partId,
    chapterId: quiz.chapterId,
    mode: quiz.mode,
    recorded: Boolean(saved),
    attemptId: saved?.attemptId || null,
    duplicate: Boolean(saved?.duplicate),
    score,
    summary,
    results,
  };
}

/** Item types whose written answer can have more right forms than the accepted list (P4-08). */
const AI_CHECK_TYPES = new Set(['translate', 'build', 'correct']);

/**
 * "Is my answer also right?": a practice-mode typed answer that did not match the accepted answers is sent to the
 * Sentence Builder (translate mode) with the question and the accepted answers as reference. Uses the student's
 * daily AI quota and is recorded like any Sentence Builder check. Signed-in students only.
 */
async function aiCheckItem({ quizToken, itemId, text }, { userId, preview = false, now = Date.now() } = {}) {
  const quiz = issued(quizToken, now);
  if (quiz.mode !== 'practice') throw new AppError(403, 'CHECK_NOT_ALLOWED', 'Answers are shown after a test is submitted');
  const item = quiz.items.find((it) => it.id === itemId);
  if (!item) throw new AppError(403, 'ITEM_NOT_IN_QUIZ', 'This question is not part of this quiz');
  if (!AI_CHECK_TYPES.has(item.type)) throw AppError.unprocessable('AI_CHECK_NOT_AVAILABLE', 'This kind of question has one right answer');
  if (gradeItem(item, { text }).correct) throw AppError.unprocessable('ANSWER_ALREADY_RIGHT', 'This answer is already marked right');
  const question = [item.prompt?.bn, item.prompt?.en].filter(Boolean).join('\n');
  const task = `${question}\nReference answers (other correct answers may exist): ${item.accept.slice(0, 5).join(' | ')}`;
  return writing.analyzeWriting(userId, { mode: 'translate', text, task }, { preview, now: new Date(now) });
}

module.exports = { signGame, newSeed, studiedParts, aiCheckItem, createPartQuiz, createRevisionQuiz, checkItem, submitQuiz, selectItems, selectRecall, SIZE, REVISION_SIZE, MODES, TOKEN_PURPOSE };
