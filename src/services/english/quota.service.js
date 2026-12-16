'use strict';

/**
 * Daily AI quota (roadmap §10.2, P4-05): each student gets config.ai.dailyLimitPerUser model calls per IST day and
 * the whole app config.ai.dailyLimitGlobal (kept below the project's free requests-per-day). A call is reserved
 * atomically before the model is asked; when either limit is reached the student still gets the rules check.
 */

const config = require('../../config');
const { EnglishAiUsage } = require('../../models');

const GLOBAL = '*';
const IST_OFFSET_MS = 5.5 * 3600 * 1000;

/** YYYY-MM-DD of `now` in India (IST, UTC+5:30). */
const dayOf = (now = new Date()) => new Date(new Date(now).getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);

/** +1 on the row if it stays within `limit`; false when the limit is already reached. */
async function take(userId, day, limit) {
  if (limit <= 0) return false;
  try {
    const doc = await EnglishAiUsage.findOneAndUpdate(
      { user_id: userId, day, calls: { $lt: limit } },
      { $inc: { calls: 1 }, $setOnInsert: { created_at: new Date() } },
      { upsert: true, returnDocument: 'after' },
    ).lean();
    return Boolean(doc);
  } catch (e) {
    if (e?.code === 11000) return false; // the row exists and is full, so the filter missed and the upsert collided
    throw e;
  }
}

/**
 * Reserve one AI call for `userId` today. Returns null when reserved, else the reason: USER_QUOTA or GLOBAL_QUOTA.
 */
async function reserve(userId, { now = new Date(), perUser = config.ai.dailyLimitPerUser, global = config.ai.dailyLimitGlobal } = {}) {
  const day = dayOf(now);
  if (!(await take(userId, day, perUser))) return 'USER_QUOTA';
  if (!(await take(GLOBAL, day, global))) {
    await EnglishAiUsage.updateOne({ user_id: userId, day, calls: { $gt: 0 } }, { $inc: { calls: -1 } });
    return 'GLOBAL_QUOTA';
  }
  return null;
}

/** Today's use for a student: { used, limit, left }. */
async function usage(userId, { now = new Date(), perUser = config.ai.dailyLimitPerUser } = {}) {
  const doc = await EnglishAiUsage.findOne({ user_id: userId, day: dayOf(now) }, { calls: 1 }).lean();
  const used = doc?.calls || 0;
  return { used, limit: perUser, left: Math.max(0, perUser - used) };
}

module.exports = { reserve, usage, dayOf, GLOBAL };
