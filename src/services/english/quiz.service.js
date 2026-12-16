'use strict';

/**
 * English Book part quiz — Mock A (roadmap §8, P3-02).
 *
 * - createPartQuiz: 10–15 items from one part, every item type the part has, easy → hard. Items the student saw in
 *   recent attempts (`exclude`, sent by the client) are avoided while enough others remain. Items go out through
 *   grading.toPublic (no answers) with a signed token listing their ids, the part and the mode.
 * - checkItem: "check answer" for one item — practice mode only, so a test cannot be answered by checking.
 * - submitQuiz: grades every item of the token (unanswered = skipped) and returns results, score and per-concept
 *   totals. For a signed-in student the attempt, concept states and mistakes are stored (attempt.service), and their
 *   last 2 attempts at the part count as recently seen.
 *
 * The token is the only state: a quiz survives a server restart, and checking / submitting can only ever touch the
 * items the server issued (no looking up answers to arbitrary items).
 */

const AppError = require('../../utils/AppError');
const { signToken, verifySignedToken } = require('../signedToken');
const content = require('./content');
const { gradeItem, toPublic } = require('./grading');
const attempts = require('./attempt.service');

const TOKEN_PURPOSE = 'english-part-quiz';
const TOKEN_TTL_SEC = 6 * 60 * 60;
const SIZE = { min: 10, max: 15, default: 12 };
const MODES = ['practice', 'test'];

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

async function createPartQuiz({ partId, mode = 'practice', size = SIZE.default, exclude = [] }, { preview = false, userId = null, rng = Math.random, now = Date.now() } = {}) {
  if (!MODES.includes(mode)) throw AppError.badRequest(`mode must be one of ${MODES.join(', ')}`);
  const { part, chapter } = partOrThrow(partId, preview);
  if (userId) exclude = [...new Set([...exclude, ...(await attempts.recentItemIds(userId, part.id))])];
  const chosen = selectItems(part.items, { size: Math.min(Math.max(size, SIZE.min), SIZE.max), exclude, rng });
  return {
    partId: part.id,
    chapterId: chapter.id,
    title: part.title,
    mode,
    quizToken: signToken(TOKEN_PURPOSE, { p: part.id, m: mode, q: chosen.map((it) => it.id) }, TOKEN_TTL_SEC, now),
    items: chosen.map((it) => toPublic(it, { rng })),
  };
}

/** The issued quiz behind a token, with its items (items removed from the content since are dropped). */
function issued(quizToken, now) {
  const t = verifySignedToken(TOKEN_PURPOSE, quizToken, now);
  if (!t || typeof t.p !== 'string' || !Array.isArray(t.q) || !MODES.includes(t.m)) {
    throw new AppError(403, 'QUIZ_TOKEN_INVALID', 'This quiz has expired or was not issued by the server. Start a new quiz.');
  }
  const hit = content.partWithItems(t.p);
  const byId = new Map((hit?.part.items || []).map((it) => [it.id, it]));
  return { token: quizToken, partId: t.p, chapterId: hit?.chapter.id || null, mode: t.m, items: t.q.map((id) => byId.get(id)).filter(Boolean) };
}

function checkItem({ quizToken, itemId, response }, { now = Date.now() } = {}) {
  const quiz = issued(quizToken, now);
  if (quiz.mode !== 'practice') throw new AppError(403, 'CHECK_NOT_ALLOWED', 'Answers are shown after a test is submitted');
  const item = quiz.items.find((it) => it.id === itemId);
  if (!item) throw new AppError(403, 'ITEM_NOT_IN_QUIZ', 'This question is not part of this quiz');
  return gradeItem(item, response);
}

async function submitQuiz({ quizToken, responses = [] }, { userId = null, now = Date.now() } = {}) {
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
  const total = results.length;

  const perConcept = new Map();
  for (const r of results) {
    const row = perConcept.get(r.concept) || { ...content.conceptCard(r.concept), total: 0, correct: 0, wrong: 0, skipped: 0 };
    row.total += 1;
    if (r.correct) row.correct += 1;
    else if (r.skipped) row.skipped += 1;
    else row.wrong += 1;
    perConcept.set(r.concept, row);
  }
  const score = { total, correct, wrong: total - correct - skipped, skipped, percent: total ? Math.round((correct / total) * 100) : 0 };
  const graded = { results, score };
  const saved = userId ? await attempts.recordPartAttempt(userId, quiz, graded, given, new Date(now)) : null;
  return {
    partId: quiz.partId,
    chapterId: quiz.chapterId,
    mode: quiz.mode,
    recorded: Boolean(saved),
    attemptId: saved?.attemptId || null,
    duplicate: Boolean(saved?.duplicate),
    score,
    concepts: [...perConcept.values()].sort((a, b) => a.correct / a.total - b.correct / b.total),
    results,
  };
}

module.exports = { createPartQuiz, checkItem, submitQuiz, selectItems, SIZE, MODES, TOKEN_PURPOSE };
