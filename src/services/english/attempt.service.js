'use strict';

/**
 * Stores what a signed-in student did in the English Book (roadmap §7.1, §8, P3-03):
 * - the submitted quiz (EnglishAttempt), once per quiz token: a second submit returns the first record;
 * - concept states (EnglishConceptState), updated by services/english/revision.logic.js;
 * - the mistake notebook (EnglishMistake): wrong answers add or reopen an entry; a later right answer resolves it.
 * Skipped items count as wrong for revision scheduling but are not mistakes (nothing was written to learn from).
 */

const crypto = require('node:crypto');
const { EnglishAttempt, EnglishConceptState, EnglishMistake } = require('../../models');
const { applyResults } = require('./revision.logic');
const { answerText, rightText } = require('./grading');

const STATE_FIELDS = ['stage', 'due_at', 'seen', 'correct', 'wrong', 'skipped', 'streak', 'recent', 'item_history', 'last_seen_at', 'last_wrong_at', 'shaky', 'mastery', 'level'];

const tokenHash = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');

async function updateConceptStates(userId, results, at) {
  const concepts = [...new Set(results.map((r) => r.concept))];
  const docs = await EnglishConceptState.find({ user_id: userId, concept: { $in: concepts } }).lean();
  const before = new Map(docs.map((d) => [d.concept, d]));
  const after = applyResults(before, results, at);
  const ops = concepts.map((concept) => {
    const s = after.get(concept);
    const set = Object.fromEntries(STATE_FIELDS.map((k) => [k, s[k]]));
    return { updateOne: { filter: { user_id: userId, concept }, update: { $set: set }, upsert: true } };
  });
  if (ops.length) await EnglishConceptState.bulkWrite(ops, { ordered: false });
  return after;
}

async function updateMistakes(userId, { partId, partOf, items, results, responses }, at) {
  const byId = new Map(items.map((it) => [it.id, it]));
  const ops = [];
  for (const r of results) {
    const item = byId.get(r.itemId);
    if (!item || r.skipped) continue;
    if (r.correct) {
      ops.push({ updateOne: { filter: { user_id: userId, source: 'quiz', item: item.id, resolved_at: null }, update: { $set: { resolved_at: at } } } });
      continue;
    }
    ops.push({
      updateOne: {
        filter: { user_id: userId, source: 'quiz', item: item.id },
        update: {
          $set: {
            concept: item.concept,
            part: partOf?.get(item.id) || partId,
            type: item.type,
            prompt: item.prompt || null,
            text_wrong: answerText(item, responses.get(item.id)),
            text_right: rightText(item),
            explain_bn: item.explain?.bn || '',
            last_at: at,
            resolved_at: null,
          },
          $inc: { count: 1 },
        },
        upsert: true,
      },
    });
  }
  if (ops.length) await EnglishMistake.bulkWrite(ops, { ordered: false });
}

/**
 * Record a graded quiz (part or revision). `quiz`: { token, kind, partId, chapterId, mode, items (full), partOf },
 * `graded`: quiz.service submit result, `responses`: Map itemId → response. Returns { attemptId, duplicate }.
 */
async function recordPartAttempt(userId, quiz, graded, responses, at = new Date()) {
  const hash = tokenHash(quiz.token);
  const existing = await EnglishAttempt.findOne({ user_id: userId, token_hash: hash }, { _id: 1 }).lean();
  if (existing) return { attemptId: String(existing._id), duplicate: true };
  const byId = new Map(quiz.items.map((it) => [it.id, it]));
  let doc;
  try {
    doc = await EnglishAttempt.create({
      user_id: userId,
      kind: quiz.kind || 'part',
      mode: quiz.mode,
      part: quiz.partId,
      chapter: quiz.chapterId,
      items: graded.results.map((r) => ({
        id: r.itemId,
        concept: r.concept,
        type: r.type,
        ok: r.correct,
        skipped: r.skipped,
        given: r.skipped ? null : answerText(byId.get(r.itemId), responses.get(r.itemId)),
      })),
      score: graded.score,
      token_hash: hash,
      submitted_at: at,
    });
  } catch (e) {
    if (e?.code === 11000) {
      const first = await EnglishAttempt.findOne({ user_id: userId, token_hash: hash }, { _id: 1 }).lean();
      return { attemptId: first ? String(first._id) : null, duplicate: true };
    }
    throw e;
  }
  await updateConceptStates(userId, graded.results, at);
  await updateMistakes(userId, { partId: quiz.partId, partOf: quiz.partOf, items: quiz.items, results: graded.results, responses }, at);
  return { attemptId: String(doc._id), duplicate: false };
}

/** Item ids from the student's last `n` attempts at a part (Mock A avoids them while enough others remain). */
async function recentItemIds(userId, partId, n = 2) {
  const docs = await EnglishAttempt.find({ user_id: userId, kind: 'part', part: partId }, { 'items.id': 1 })
    .sort({ submitted_at: -1 })
    .limit(n)
    .lean();
  return [...new Set(docs.flatMap((d) => d.items.map((it) => it.id)))];
}

module.exports = { recordPartAttempt, recentItemIds, tokenHash };
