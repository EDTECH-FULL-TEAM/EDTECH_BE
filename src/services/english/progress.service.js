'use strict';

/**
 * English Book reading progress: completed parts, bookmarks, last part opened (roadmap §7, P2-03).
 * Completion is the student's own choice ("Mark as completed"); nothing is ever locked by it. It starts the review
 * schedule of the lesson's concepts (memory.service), but never counts as remembering them.
 */

const EnglishProgress = require('../../models/EnglishProgress');
const content = require('./content');
const memory = require('./memory.service');

const EMPTY_PART = Object.freeze({ completedAt: null, bookmarked: false, lastSeenAt: null });
const asDate = (v) => (v ? new Date(v) : null);

/** Per-chapter and overall completion over the parts students can open now. */
function summarise(parts, { preview }) {
  const order = content.readingOrder(preview);
  const byChapter = {};
  let completed = 0;
  for (const id of order) {
    const chapter = id.slice(0, 5);
    const row = (byChapter[chapter] ||= { completed: 0, total: 0 });
    row.total += 1;
    if (parts[id]?.completedAt) {
      row.completed += 1;
      completed += 1;
    }
  }
  const bookmarks = Object.entries(parts).filter(([id, p]) => p.bookmarked && order.includes(id)).map(([id]) => id);
  // The first part, in reading order, that is not completed: the suggested next step (never a lock).
  const suggestedNext = order.find((id) => !parts[id]?.completedAt) || null;
  return { completed, total: order.length, byChapter, bookmarks, suggestedNext };
}

function present(doc, opts) {
  const parts = doc?.parts || {};
  return { parts, last: doc?.last?.part ? { part: doc.last.part, at: doc.last.at } : null, summary: summarise(parts, opts) };
}

async function getProgress(userId, { preview = false } = {}) {
  const doc = await EnglishProgress.findOne({ user_id: userId }).lean();
  return present(doc, { preview });
}

/**
 * Applies changes: parts: [{ id, completed?, completedAt?, bookmarked?, seen? }], last?: part id.
 * Unknown or hidden part ids are skipped and returned in `ignored` (content can change between visits).
 * completedAt (from a guest's browser) is kept if it is earlier than an existing one and not in the future.
 */
async function saveProgress(userId, { parts = [], last } = {}, { preview = false, now = new Date() } = {}) {
  const doc = await EnglishProgress.findOne({ user_id: userId }).lean();
  const current = doc?.parts || {};
  const set = {};
  const ignored = [];
  const finished = [];
  const undone = [];
  for (const change of parts) {
    if (!content.partExists(change.id, { preview })) {
      ignored.push(change.id);
      continue;
    }
    const before = { ...EMPTY_PART, ...current[change.id] };
    const after = { ...before };
    if (change.completed === true) {
      const given = asDate(change.completedAt);
      const candidate = given && given <= now ? given : now;
      after.completedAt = before.completedAt && asDate(before.completedAt) <= candidate ? before.completedAt : candidate;
    } else if (change.completed === false) {
      after.completedAt = null;
    }
    if (after.completedAt && !before.completedAt) finished.push({ partId: change.id, at: after.completedAt });
    if (!after.completedAt && before.completedAt) undone.push(change.id);
    if (typeof change.bookmarked === 'boolean') after.bookmarked = change.bookmarked;
    if (change.seen) after.lastSeenAt = now;
    set[`parts.${change.id}`] = after;
  }
  if (last) {
    if (content.partExists(last, { preview })) set.last = { part: last, at: now };
    else ignored.push(last);
  }
  if (!Object.keys(set).length) return { ...present(doc, { preview }), ignored };
  const saved = await EnglishProgress.findOneAndUpdate({ user_id: userId }, { $set: set }, { upsert: true, returnDocument: 'after' }).lean();
  if (finished.length) await memory.scheduleLessons(userId, finished);
  if (undone.length) await memory.unscheduleLessons(userId, undone, Object.keys(saved.parts).filter((id) => saved.parts[id]?.completedAt));
  return { ...present(saved, { preview }), ignored };
}

module.exports = { getProgress, saveProgress, summarise };
