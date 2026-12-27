'use strict';

/**
 * Stores what a signed-in student did in the English Book (roadmap §7.1, §8, P3-03):
 * - the submitted quiz (EnglishAttempt), once per quiz token: a second submit returns the first record;
 * - concept states (EnglishConceptState), updated by services/english/revision.logic.js;
 * - the mistake notebook (EnglishMistake): wrong answers add or reopen an entry; a later right answer resolves it.
 * Unsure answers (grading.js) change neither the concept states nor the notebook.
 * Skipped items count as wrong for revision scheduling but are not mistakes (nothing was written to learn from).
 */

const crypto = require('node:crypto');
const { EnglishAttempt, EnglishConceptState, EnglishMistake } = require('../../models');
const { applyResults } = require('./revision.logic');
const mongoose = require('mongoose');
const AppError = require('../../utils/AppError');
const content = require('./content');
const { answerText, rightText, toPublic } = require('./grading');

const STATE_FIELDS = ['stage', 'due_at', 'seen', 'correct', 'wrong', 'skipped', 'streak', 'recent', 'item_history', 'last_seen_at', 'last_wrong_at', 'shaky', 'mastery', 'level'];

const tokenHash = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');

/** Concept states before this quiz and after it (computed, not yet written). */
async function conceptStates(userId, all, at) {
  const results = all.filter((r) => !r.unsure);
  const concepts = [...new Set(results.map((r) => r.concept))];
  const docs = await EnglishConceptState.find({ user_id: userId, concept: { $in: concepts } }).lean();
  const before = new Map(docs.map((d) => [d.concept, d]));
  return { concepts, before, after: applyResults(before, results, at) };
}

async function writeConceptStates(userId, { concepts, after }) {
  const ops = concepts.map((concept) => {
    const s = after.get(concept);
    const set = Object.fromEntries(STATE_FIELDS.map((k) => [k, s[k]]));
    return { updateOne: { filter: { user_id: userId, concept }, update: { $set: set }, upsert: true } };
  });
  if (ops.length) await EnglishConceptState.bulkWrite(ops, { ordered: false });
}

async function updateMistakes(userId, { partId, partOf, items, results, responses }, at) {
  const byId = new Map(items.map((it) => [it.id, it]));
  const ops = [];
  for (const r of results) {
    const item = byId.get(r.itemId);
    if (!item || r.skipped || r.unsure) continue;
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
async function recordPartAttempt(userId, quiz, graded, responses, at = new Date(), { summarize = () => null } = {}) {
  const hash = tokenHash(quiz.token);
  const existing = await EnglishAttempt.findOne({ user_id: userId, token_hash: hash }, { _id: 1, summary: 1 }).lean();
  if (existing) return { attemptId: String(existing._id), duplicate: true, summary: existing.summary || null };
  const byId = new Map(quiz.items.map((it) => [it.id, it]));
  const states = await conceptStates(userId, graded.results, at);
  const summary = summarize(states.before, states.after);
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
        unsure: Boolean(r.unsure),
        given: r.skipped ? null : answerText(byId.get(r.itemId), responses.get(r.itemId)),
      })),
      score: graded.score,
      summary,
      token_hash: hash,
      submitted_at: at,
    });
  } catch (e) {
    if (e?.code === 11000) {
      const first = await EnglishAttempt.findOne({ user_id: userId, token_hash: hash }, { _id: 1, summary: 1 }).lean();
      return { attemptId: first ? String(first._id) : null, duplicate: true, summary: first?.summary || null };
    }
    throw e;
  }
  await writeConceptStates(userId, states);
  await updateMistakes(userId, { partId: quiz.partId, partOf: quiz.partOf, items: quiz.items, results: graded.results, responses }, at);
  return { attemptId: String(doc._id), duplicate: false, summary };
}

/** Item ids from the student's last `n` attempts at a part (Mock A avoids them while enough others remain). */
async function recentItemIds(userId, partId, n = 2) {
  const docs = await EnglishAttempt.find({ user_id: userId, kind: 'part', part: partId }, { 'items.id': 1 })
    .sort({ submitted_at: -1 })
    .limit(n)
    .lean();
  return [...new Set(docs.flatMap((d) => d.items.map((it) => it.id)))];
}

/**
 * A stored attempt for its owner: score, summary and every item with the student's answer and, from the current
 * content, the question and its right answer (items since removed from the content come back without them).
 */
async function getAttempt(userId, attemptId) {
  if (!mongoose.isValidObjectId(attemptId)) throw AppError.notFound('ATTEMPT_NOT_FOUND', 'Result not found');
  const doc = await EnglishAttempt.findOne({ _id: attemptId, user_id: userId }).lean();
  if (!doc) throw AppError.notFound('ATTEMPT_NOT_FOUND', 'Result not found');
  return {
    id: String(doc._id),
    kind: doc.kind,
    mode: doc.mode,
    partId: doc.part,
    chapterId: doc.chapter,
    submittedAt: doc.submitted_at,
    score: doc.score,
    summary: doc.summary,
    items: doc.items.map((it) => {
      const hit = content.itemWithContext(it.id);
      const pub = hit ? toPublic(hit.item) : null;
      return {
        itemId: it.id,
        concept: it.concept,
        type: it.type,
        correct: it.ok,
        skipped: it.skipped,
        unsure: Boolean(it.unsure),
        given: it.given,
        partId: hit?.part.id || null,
        question: pub && { prompt: pub.prompt, options: pub.options, segments: pub.segments },
        right: hit ? rightText(hit.item) : null,
        explain: hit?.item.explain?.bn || null,
      };
    }),
  };
}

/** The student's recent attempts, newest first (list view; no items). */
async function listAttempts(userId, { limit = 20 } = {}) {
  const docs = await EnglishAttempt.find({ user_id: userId }, { kind: 1, mode: 1, part: 1, chapter: 1, score: 1, submitted_at: 1 })
    .sort({ submitted_at: -1 })
    .limit(limit)
    .lean();
  return docs.map((d) => ({ id: String(d._id), kind: d.kind, mode: d.mode, partId: d.part, chapterId: d.chapter, score: d.score, submittedAt: d.submitted_at }));
}

module.exports = { recordPartAttempt, recentItemIds, getAttempt, listAttempts, tokenHash, conceptStates, writeConceptStates };
