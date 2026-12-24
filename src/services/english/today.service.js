'use strict';

/**
 * "Today" on the English home (roadmap P6-02, P6-05, O-01): a sentence of the day for everyone and, for a
 * signed-in student, what is due for revision, the weakest concepts, open mistakes and days practised this week.
 * Everything comes from published Book content and the student's own records; nothing is generated.
 */

const content = require('./content');
const { lessonFor } = require('./mistake.service');
const { EnglishConceptState, EnglishMistake, EnglishAttempt } = require('../../models');

const DAY = 86400000;
/** Days since 1970-01-01 in India (UTC+5:30), so the sentence changes at Indian midnight. */
const indianDay = (now) => Math.floor((now + 330 * 60000) / DAY);

/**
 * One worked example from a published lesson, the same for everyone on a given day: Bengali, English, the
 * word-by-word breakdown and note, and the lesson it comes from. Short sentences only (a sentence to remember).
 */
function sentenceOfDay(now = Date.now(), { preview = false } = {}) {
  const c = content.load();
  const pool = [];
  for (const id of content.readingOrder(preview)) {
    const { part, chapter } = c.parts.get(id);
    for (const ex of part.examples || []) {
      if (ex.bn && ex.en && ex.en.split(/\s+/).length <= 12) pool.push({ ex, part, chapter });
    }
  }
  if (!pool.length) return null;
  const { ex, part, chapter } = pool[indianDay(now) % pool.length];
  return {
    bn: ex.bn,
    en: ex.en,
    breakdown: ex.breakdown || [],
    note: ex.note || null,
    lesson: { partId: part.id, chapterId: chapter.id, title: part.title },
  };
}

const conceptView = (state, preview) => ({
  ...content.conceptCard(state.concept),
  mastery: Math.round((state.mastery || 0) * 100),
  dueAt: state.due_at,
  lesson: lessonFor(state.concept, null, preview),
});

/** The signed-in part: revision due now, weakest concepts, open mistakes, days practised in the last 7. */
async function studentToday(userId, now = Date.now(), { preview = false } = {}) {
  const at = new Date(now);
  const weekAgo = new Date(now - 7 * DAY);
  const [dueCount, due, weak, openMistakes, attempts] = await Promise.all([
    EnglishConceptState.countDocuments({ user_id: userId, due_at: { $lte: at } }),
    EnglishConceptState.find({ user_id: userId, due_at: { $lte: at } }).sort({ due_at: 1 }).limit(5).lean(),
    EnglishConceptState.find({ user_id: userId, seen: { $gte: 2 }, $or: [{ shaky: true }, { mastery: { $lt: 0.6 } }] })
      .sort({ mastery: 1, last_wrong_at: -1 }).limit(3).lean(),
    EnglishMistake.countDocuments({ user_id: userId, resolved_at: null }),
    EnglishAttempt.find({ user_id: userId, submitted_at: { $gte: weekAgo } }).select('submitted_at').lean(),
  ]);
  const days = new Set(attempts.map((a) => indianDay(new Date(a.submitted_at).getTime())));
  const today = indianDay(now);
  let streak = 0;
  while (days.has(today - streak)) streak += 1;
  return {
    due: { count: dueCount, concepts: due.map((s) => conceptView(s, preview)) },
    weak: weak.map((s) => conceptView(s, preview)),
    mistakes: { open: openMistakes },
    week: { active: [...Array(7)].map((_, i) => days.has(today - 6 + i)), streak },
  };
}

async function today(userId, { now = Date.now(), preview = false } = {}) {
  return {
    sentence: sentenceOfDay(now, { preview }),
    student: userId ? await studentToday(userId, now, { preview }) : null,
  };
}

module.exports = { today, sentenceOfDay, indianDay };
