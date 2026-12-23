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
  const flashcards = {};
  let studied = 0;
  let bookmarked = 0;
  let mastered = 0;
  let forgotten = 0;
  let due = 0;
  let reviews = 0;
  const now = Date.now();
  for (const [key, v] of Object.entries(doc?.entities || {})) {
    entities[key] = { studiedAt: v.studied_at ?? null, bookmarked: Boolean(v.bookmarked), viewedAt: v.viewed_at ?? null };
    if (v.studied_at) studied += 1;
    if (v.bookmarked) bookmarked += 1;
  }
  for (const [key, v] of Object.entries(doc?.flashcards || {})) {
    const nextReviewAt = v.next_review_at ?? null;
    flashcards[key] = {
      rating: v.rating ?? null,
      intervalDays: v.interval_days ?? 0,
      easeFactor: v.ease_factor ?? 2.5,
      repetitions: v.repetitions ?? 0,
      nextReviewAt,
      reviewCount: v.review_count ?? 0,
      correctCount: v.correct_count ?? 0,
      incorrectCount: v.incorrect_count ?? 0,
      mastered: Boolean(v.mastered),
      lastReviewAt: v.last_review_at ?? null,
    };
    if (v.mastered) mastered += 1;
    if (v.rating === 'again' || ((v.incorrect_count ?? 0) > (v.correct_count ?? 0))) forgotten += 1;
    if (nextReviewAt && new Date(nextReviewAt).getTime() <= now) due += 1;
    reviews += v.review_count ?? 0;
  }
  const last = doc?.last?.entity ? { section: doc.last.section, entity: doc.last.entity, at: doc.last.at } : null;
  return { entities, flashcards, last, counts: { studied, bookmarked, mastered, forgotten, due, reviews } };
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

function schedule(current, rating, now = new Date()) {
  const again = rating === 'again';
  const hard = rating === 'hard';
  const easy = rating === 'easy';
  const repetitions = again ? 0 : (current.repetitions ?? 0) + 1;
  let ease = Math.max(1.3, (current.ease_factor ?? 2.5) + (easy ? 0.15 : hard ? -0.05 : again ? -0.20 : 0.05));
  let interval;
  if (again) interval = 10 / 1440;
  else if (repetitions === 1) interval = 1;
  else if (repetitions === 2) interval = 3;
  else interval = hard ? Math.max(2, Math.round((current.interval_days ?? 3) * 1.2)) : easy ? Math.max(7, Math.round((current.interval_days ?? 3) * ease)) : Math.max(7, Math.round((current.interval_days ?? 3) * ease));
  const next = new Date(now.getTime() + interval * 86_400_000);
  return { repetitions, ease, interval, next, mastered: !again && repetitions >= 4 && interval >= 21 };
}

async function updateFlashcard(userId, section, entityId, cardId, rating) {
  const cardKey = `${section}:${entityId}:${cardId}`;
  const doc = await IndiaHubProgress.findOne({ user_id: userId }).lean();
  const current = doc?.flashcards?.[cardKey] || {};
  const result = schedule(current, rating);
  const now = new Date();
  const set = {
    [`flashcards.${cardKey}`]: {
      rating,
      interval_days: result.interval,
      ease_factor: result.ease,
      repetitions: result.repetitions,
      next_review_at: result.next,
      review_count: (current.review_count ?? 0) + 1,
      correct_count: (current.correct_count ?? 0) + (rating === 'again' ? 0 : 1),
      incorrect_count: (current.incorrect_count ?? 0) + (rating === 'again' ? 1 : 0),
      mastered: result.mastered,
      last_review_at: now,
    },
  };
  const saved = await IndiaHubProgress.findOneAndUpdate(
    { user_id: userId },
    { $set: set, $setOnInsert: { user_id: userId } },
    { upsert: true, new: true, lean: true },
  );
  return present(saved);
}

module.exports = { getProgress, update, updateFlashcard, schedule, keyOf };
