'use strict';

/**
 * Mistake notebook (roadmap §7.1, §9, P3-07). Entries are written by attempt.service on quiz submit; here the owner
 * reads them (open / resolved, by concept) with a link to the lesson that teaches the concept, marks one resolved or
 * open again, and keeps a short personal note on it.
 */

const mongoose = require('mongoose');
const { EnglishMistake } = require('../../models');
const AppError = require('../../utils/AppError');
const content = require('./content');

const STATUSES = ['open', 'resolved', 'all'];
const NOTE_MAX = 500;

/** The lesson to re-read for a concept: the mistake's own part when it teaches it, else the first visible part that does. */
function lessonFor(concept, partId, preview) {
  const c = content.load();
  const own = partId && c.parts.get(partId);
  const teaches = (hit) => hit && content.visible(hit.chapter, preview) && hit.part.concepts.includes(concept);
  if (teaches(own)) return { partId: own.part.id, chapterId: own.chapter.id };
  for (const id of c.conceptParts.get(concept) || []) {
    const hit = c.parts.get(id);
    if (hit && content.visible(hit.chapter, preview)) return { partId: hit.part.id, chapterId: hit.chapter.id };
  }
  return null;
}

function view(doc, preview) {
  return {
    id: String(doc._id),
    source: doc.source,
    concept: content.conceptCard(doc.concept),
    itemId: doc.item,
    partId: doc.part,
    type: doc.type,
    prompt: doc.prompt,
    wrong: doc.text_wrong,
    right: doc.text_right,
    explain: doc.explain_bn || null,
    count: doc.count,
    note: doc.note || '',
    lastAt: doc.last_at,
    resolvedAt: doc.resolved_at,
    lesson: lessonFor(doc.concept, doc.part, preview),
  };
}

/**
 * The student's notebook: `items` (newest mistake first) for the chosen status / concept, `counts` of open and
 * resolved entries, and `concepts` — every concept with open mistakes, most first, with its lesson link.
 */
async function listMistakes(userId, { status = 'open', concept = null, limit = 100, preview = false } = {}) {
  const filter = { user_id: userId };
  if (status === 'open') filter.resolved_at = null;
  else if (status === 'resolved') filter.resolved_at = { $ne: null };
  if (concept) filter.concept = concept;
  const [docs, open, resolved, byConcept] = await Promise.all([
    EnglishMistake.find(filter).sort({ last_at: -1, _id: -1 }).limit(limit).lean(),
    EnglishMistake.countDocuments({ user_id: userId, resolved_at: null }),
    EnglishMistake.countDocuments({ user_id: userId, resolved_at: { $ne: null } }),
    EnglishMistake.aggregate([
      { $match: { user_id: userId, resolved_at: null } },
      { $sort: { last_at: -1 } },
      { $group: { _id: '$concept', open: { $sum: 1 }, part: { $first: '$part' }, lastAt: { $first: '$last_at' } } },
      { $sort: { open: -1, lastAt: -1 } },
    ]),
  ]);
  return {
    status,
    counts: { open, resolved },
    concepts: byConcept.map((g) => ({ ...content.conceptCard(g._id), open: g.open, lastAt: g.lastAt, lesson: lessonFor(g._id, g.part, preview) })),
    items: docs.map((d) => view(d, preview)),
  };
}

/** Owner only: `resolved` true / false marks it resolved / open again; `note` replaces the personal note. */
async function updateMistake(userId, id, { resolved, note } = {}, { now = new Date(), preview = false } = {}) {
  if (!mongoose.isValidObjectId(id)) throw AppError.notFound('MISTAKE_NOT_FOUND', 'Mistake not found');
  const set = {};
  if (resolved !== undefined) set.resolved_at = resolved ? now : null;
  if (note !== undefined) set.note = String(note).trim().slice(0, NOTE_MAX);
  const doc = await EnglishMistake.findOneAndUpdate({ _id: id, user_id: userId }, { $set: set }, { returnDocument: 'after' }).lean();
  if (!doc) throw AppError.notFound('MISTAKE_NOT_FOUND', 'Mistake not found');
  return view(doc, preview);
}

module.exports = { listMistakes, updateMistake, lessonFor, STATUSES, NOTE_MAX };
