'use strict';

/**
 * Sentence Builder for a signed-in student (roadmap §7.2, P4-06): analyse a sentence / translation / paragraph
 * (services/english/ai), then feed the learning loop — each error concept counts as a wrong answer for spaced
 * revision and goes into the mistake notebook (source "sentence") — and keep the history.
 */

const mongoose = require('mongoose');
const { EnglishSubmission, EnglishMistake } = require('../../models');
const AppError = require('../../utils/AppError');
const ai = require('./ai');
const quota = require('./quota.service');
const content = require('./content');
const { lessonFor } = require('./mistake.service');
const { recordResults } = require('./memory.service');

const words = (s) => (String(s).match(/[A-Za-z']+/g) || []).length;

function lessonsOf(concepts, preview) {
  return concepts.map((id) => ({ ...content.conceptCard(id), lesson: lessonFor(id, null, preview) }));
}

async function recordLearning(userId, analysis, at, preview) {
  const errors = analysis.errors.filter((e) => e.severity === 'error' && e.concept);
  const concepts = [...new Set(errors.map((e) => e.concept))];
  if (concepts.length) {
    const results = concepts.map((concept) => ({ concept, correct: false, skipped: false, itemId: null, written: true }));
    await recordResults(userId, results, at);
  }
  const ops = errors.map((e) => ({
    updateOne: {
      filter: { user_id: userId, source: 'sentence', concept: e.concept, text_wrong: e.wrong, text_right: e.right },
      update: {
        $set: {
          type: 'write',
          part: lessonFor(e.concept, null, preview)?.partId || null,
          prompt: { en: analysis.original.slice(0, 300) },
          explain_bn: e.explain_bn || e.rule_bn || '',
          last_at: at,
          resolved_at: null,
        },
        $inc: { count: 1 },
      },
      upsert: true,
    },
  }));
  if (ops.length) await EnglishMistake.bulkWrite(ops, { ordered: false });
}

/** A sentence the student wrote that matches a checked answer: counts as a written right answer for its concept. */
const recordRight = (userId, concept, itemId, at) => recordResults(userId, [{ concept, correct: true, skipped: false, itemId, written: true }], at);

/** Analyse, record and return { id, source, reason, cached, model, analysis, lessons, usage }. */
/**
 * `deep`: false → the free rules check only (no AI call, no quota used); true or absent → AI on the daily quota,
 * rules as the fallback. The page asks for the rules check first and calls AI only when the student asks for it.
 */
async function analyzeWriting(userId, { mode, text, task = null, deep }, { now = new Date(), preview = false, aiOptions = {} } = {}) {
  const started = Date.now();
  const options = deep === false ? { ...aiOptions, provider: 'rules' } : aiOptions;
  const res = await ai.analyze({ mode, text, task }, { reserve: () => quota.reserve(userId, { now }), ...options });
  if (deep === false && res.reason === 'no_ai') res.reason = 'basic_first';
  const { analysis } = res;
  const concepts = [...new Set(analysis.errors.map((e) => e.concept).filter(Boolean))];
  await recordLearning(userId, analysis, now, preview);
  const doc = await EnglishSubmission.create({
    user_id: userId,
    mode,
    task: task || null,
    text: analysis.original,
    analysis,
    source: res.source,
    reason: res.reason,
    model: res.model,
    concepts,
    error_count: analysis.errors.filter((e) => e.severity === 'error').length,
    words: words(analysis.original),
    ms: Date.now() - started,
    created_at: now,
  });
  return {
    id: String(doc._id),
    source: res.source,
    reason: res.reason,
    cached: res.cached,
    model: res.model,
    analysis,
    lessons: lessonsOf(concepts, preview),
    usage: await quota.usage(userId, { now }),
  };
}

const summary = (d) => ({
  id: String(d._id),
  mode: d.mode,
  text: d.text.length > 160 ? `${d.text.slice(0, 157)}…` : d.text,
  verdict: d.analysis?.verdict || null,
  errorCount: d.error_count,
  source: d.source,
  createdAt: d.created_at,
});

async function listSubmissions(userId, { limit = 20 } = {}) {
  const docs = await EnglishSubmission.find({ user_id: userId }, { mode: 1, text: 1, 'analysis.verdict': 1, error_count: 1, source: 1, created_at: 1 })
    .sort({ created_at: -1, _id: -1 })
    .limit(limit)
    .lean();
  return docs.map(summary);
}

async function getSubmission(userId, id, { preview = false } = {}) {
  if (!mongoose.isValidObjectId(id)) throw AppError.notFound('SUBMISSION_NOT_FOUND', 'Not found');
  const d = await EnglishSubmission.findOne({ _id: id, user_id: userId }).lean();
  if (!d) throw AppError.notFound('SUBMISSION_NOT_FOUND', 'Not found');
  return {
    id: String(d._id),
    mode: d.mode,
    task: d.task,
    text: d.text,
    source: d.source,
    reason: d.reason,
    model: d.model,
    analysis: d.analysis,
    lessons: lessonsOf(d.concepts || [], preview),
    createdAt: d.created_at,
  };
}

/**
 * Progress: totals, the share of recent sentences with no errors, errors per 100 words then and now, the most
 * frequent mistake topics, and today's AI use.
 */
async function writingStats(userId, { now = new Date(), preview = false } = {}) {
  const uid = userId;
  const [total, recent, frequent, usage] = await Promise.all([
    EnglishSubmission.countDocuments({ user_id: uid }),
    EnglishSubmission.find({ user_id: uid }, { error_count: 1, words: 1, created_at: 1 }).sort({ created_at: -1 }).limit(20).lean(),
    EnglishSubmission.aggregate([
      { $match: { user_id: uid } },
      { $unwind: '$concepts' },
      { $group: { _id: '$concepts', count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: 5 },
    ]),
    quota.usage(uid, { now }),
  ]);
  const per100 = (list) => {
    const w = list.reduce((s, d) => s + (d.words || 0), 0);
    return w ? Math.round((list.reduce((s, d) => s + d.error_count, 0) / w) * 1000) / 10 : null;
  };
  const ordered = [...recent].reverse();
  const half = Math.floor(ordered.length / 2);
  return {
    total,
    recent: recent.length,
    errorFree: recent.length ? Math.round((recent.filter((d) => d.error_count === 0).length / recent.length) * 100) : null,
    errorsPer100Words: { earlier: half ? per100(ordered.slice(0, half)) : null, latest: per100(ordered.slice(half)) },
    frequent: frequent.map((g) => ({ ...content.conceptCard(g._id), count: g.count, lesson: lessonFor(g._id, null, preview) })),
    usage,
  };
}

module.exports = { analyzeWriting, listSubmissions, getSubmission, writingStats, recordLearning, recordRight, lessonsOf };
