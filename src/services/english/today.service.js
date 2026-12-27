'use strict';

/**
 * "Today" on the English home (roadmap P6-02, P6-05, O-01): a sentence of the day for everyone and, for a
 * signed-in student, what is due for revision, the weakest concepts, open mistakes and days practised this week.
 * Everything comes from published Book content and the student's own records; nothing is generated.
 */

const content = require('./content');
const { lessonFor } = require('./mistake.service');
const { dayOf, memoryState } = require('./revision.logic');
const { EnglishConceptState, EnglishMistake, EnglishAttempt } = require('../../models');

const DAY = 86400000;
const indianDay = dayOf; // the sentence changes at Indian midnight
const WEAK_ORDER = (a, b) => (a.mastery || 0) - (b.mastery || 0) || new Date(b.last_wrong_at || 0) - new Date(a.last_wrong_at || 0);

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
  lesson: lessonFor(state.last_concept || state.concept, null, preview),
});

/** The signed-in part: revision due now, weakest concepts, open mistakes, days practised in the last 7. */
async function studentToday(userId, now = Date.now(), { preview = false } = {}) {
  const at = new Date(now);
  const weekAgo = new Date(now - 7 * DAY);
  const [states, openMistakes, attempts] = await Promise.all([
    EnglishConceptState.find({ user_id: userId }, { item_history: 0, recent: 0 }).lean(), // at most one per skill, < 400
    EnglishMistake.countDocuments({ user_id: userId, resolved_at: null }),
    EnglishAttempt.find({ user_id: userId, submitted_at: { $gte: weekAgo } }).select('submitted_at').lean(),
  ]);
  const days = new Set(attempts.map((a) => indianDay(new Date(a.submitted_at).getTime())));
  const today = indianDay(now);
  const due = states.filter((s) => s.due_at && s.due_at <= at).sort((a, b) => a.due_at - b.due_at);
  const memory = { new: 0, weak: 0, due: 0, learning: 0, strong: 0, mastered: 0 };
  const weak = [];
  for (const s of states) {
    const state = memoryState(s, at);
    memory[state] += 1;
    if (state === 'weak') weak.push(s);
  }
  let streak = 0;
  while (days.has(today - streak)) streak += 1;
  return {
    due: { count: due.length, concepts: due.slice(0, 5).map((s) => conceptView(s, preview)) },
    memory,
    weak: weak.sort(WEAK_ORDER).slice(0, 3).map((s) => conceptView(s, preview)),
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
