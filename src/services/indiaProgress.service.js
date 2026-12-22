'use strict';

/**
 * India Knowledge Hub progress for a signed-in student: which entities they marked as studied or bookmarked, and
 * the one they opened last ("Continue learning"). Keys are "<section>:<entity id>". Only published entities
 * (services/india.js) can be recorded; the route checks that first.
 */

const { IndiaHubProgress } = require('../models');

const keyOf = (section, id) => `${section}:${id}`;

const present = (doc) => {
  const entities = {};
  let studied = 0;
  let bookmarked = 0;
  for (const [key, v] of Object.entries(doc?.entities || {})) {
    entities[key] = { studiedAt: v.studied_at ?? null, bookmarked: Boolean(v.bookmarked), viewedAt: v.viewed_at ?? null };
    if (v.studied_at) studied += 1;
    if (v.bookmarked) bookmarked += 1;
  }
  const last = doc?.last?.entity ? { section: doc.last.section, entity: doc.last.entity, at: doc.last.at } : null;
  return { entities, last, counts: { studied, bookmarked } };
};

async function getProgress(userId) {
  return present(await IndiaHubProgress.findOne({ user_id: userId }).lean());
}

/** Applies { studied?, bookmarked?, viewed? } to one entity and returns the whole progress. */
async function update(userId, section, id, { studied, bookmarked, viewed }) {
  const key = `entities.${keyOf(section, id)}`;
  const now = new Date();
  const set = {};
  if (studied !== undefined) set[`${key}.studied_at`] = studied ? now : null;
  if (bookmarked !== undefined) set[`${key}.bookmarked`] = bookmarked;
  if (viewed) Object.assign(set, { [`${key}.viewed_at`]: now, last: { section, entity: id, at: now } });
  const doc = await IndiaHubProgress.findOneAndUpdate(
    { user_id: userId },
    { $set: set, $setOnInsert: { user_id: userId } },
    { upsert: true, new: true, lean: true },
  );
  return present(doc);
}

module.exports = { getProgress, update, keyOf };
