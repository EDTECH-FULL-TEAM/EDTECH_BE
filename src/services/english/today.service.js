'use strict';

/**
 * "Today" on the English home (roadmap P6-02, P6-05, O-01): a sentence of the day for everyone and, for a
 * signed-in student, the plan for today (plan.logic.js), what is due for revision, the weakest concepts, open
 * mistakes and days practised this week.
 * Everything comes from published Book content and the student's own records; nothing is generated.
 */

const mongoose = require('mongoose');
const content = require('./content');
const { lessonFor } = require('./mistake.service');
const { dayOf, memoryState } = require('./revision.logic');
const { buildPlan, streakOf } = require('./plan.logic');
const writing = require('./writing.service');
const spoken = require('./spoken.service');
const { CHAPTERS } = require('../../../db/english/course');
const {
  EnglishConceptState, EnglishMistake, EnglishAttempt, EnglishProgress, EnglishSubmission, EnglishWriting, VocabularyDailyActivity, User,
} = require('../../models');

const DAY = 86400000;
const indianDay = dayOf; // the sentence changes at Indian midnight
const STREAK_DAYS = 90; // how far back practice days are read
const WEAK_ORDER = (a, b) => (a.mastery || 0) - (b.mastery || 0) || new Date(b.last_wrong_at || 0) - new Date(a.last_wrong_at || 0);

/**
 * One worked example from a published lesson, the same for everyone on a given day: Bengali, English, the
 * word-by-word breakdown and note, and the lesson it comes from. Short sentences only (a sentence to remember).
 * With `studied` (part ids a student has finished) only those lessons are used.
 */
function sentenceOfDay(now = Date.now(), { preview = false, studied = null } = {}) {
  const c = content.load();
  const pool = [];
  for (const id of content.readingOrder(preview)) {
    if (studied && !studied.has(id)) continue;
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

/** Everything the student did, as days (Indian calendar) and as what is already done today. */
async function practiceOf(userId, now, progress) {
  const since = new Date(now - STREAK_DAYS * DAY);
  const [attempts, submissions, drafts, vocabulary, speech] = await Promise.all([
    EnglishAttempt.find({ user_id: userId, submitted_at: { $gte: since } }).select('submitted_at kind').lean(),
    EnglishSubmission.find({ user_id: userId, created_at: { $gte: since } }).select('created_at mode').lean(),
    EnglishWriting.find({ user_id: userId }).select('task_id last progress').lean(),
    VocabularyDailyActivity.find({ user_id: userId, updated_at: { $gte: since } }).select('updated_at').lean(),
    spoken.getSpokenProgress(userId),
  ]);
  const today = indianDay(now);
  const day = (x) => (x ? indianDay(new Date(x).getTime()) : null);
  const is = (x) => day(x) === today;
  const lessons = Object.values(progress?.parts || {}).map((p) => p.completedAt).filter(Boolean);
  const spokenAt = Object.values(speech.lessons).map((l) => l.lastAt);
  const written = drafts.map((w) => w.last?.at);
  const paragraphs = drafts.map((w) => w.progress?.at);
  const all = [...attempts.map((a) => a.submitted_at), ...submissions.map((x) => x.created_at), ...vocabulary.map((v) => v.updated_at), ...lessons, ...spokenAt, ...written, ...paragraphs];
  return {
    days: new Set(all.map(day).filter((x) => x !== null)),
    started: new Set(drafts.filter((w) => w.progress).map((w) => w.task_id)),
    spokenDone: new Set(Object.entries(speech.lessons).filter(([, l]) => l.done).map(([id]) => id)),
    doneToday: {
      recall: attempts.filter((a) => a.kind === 'revision' && is(a.submitted_at)).length,
      lessons: lessons.filter(is).length,
      vocabulary: vocabulary.some((v) => is(v.updated_at)),
      sentence: paragraphs.some(is) || submissions.some((x) => x.mode !== 'task' && is(x.created_at)),
      writing: written.some(is),
      speaking: spokenAt.some(is),
    },
  };
}

const titleOf = (partId) => {
  const { part, chapter } = content.load().parts.get(partId);
  return { partId, title: part.title, chapterTitle: CHAPTERS.find((c) => c.id === chapter.id).title };
};

/** The plan with titles; the same for a guest, who has nothing to recall yet. */
async function planFor(userId, now, { states = [], progress = null, practice = null, preview = false } = {}) {
  const [tasks, user] = await Promise.all([
    writing.listTasks(userId),
    userId && mongoose.isValidObjectId(userId) ? User.findById(userId).select('target_exam target_exam_date').lean() : null,
  ]);
  const plan = buildPlan({
    now,
    states,
    order: content.readingOrder(preview),
    chapterOf: (id) => id.slice(0, 5),
    parts: progress?.parts || {},
    last: progress?.last || null,
    stages: tasks.stages,
    paragraphs: tasks.passages.map((p) => ({ ...p, started: Boolean(practice?.started.has(p.id)) })),
    spoken: spoken.getSpokenCourse({ preview }).levels.flatMap((l) => l.modules).filter((m) => m.available).map((m) => ({ id: m.id, title: m.title, minutes: m.minutes, done: Boolean(practice?.spokenDone.has(m.id)) })),
    days: practice?.days || new Set(),
    doneToday: practice?.doneToday || { recall: 0, lessons: 0, vocabulary: false, sentence: false, writing: false, speaking: false },
    examDate: user?.target_exam_date || null,
    targetExam: user?.target_exam || null,
  });
  for (const blocks of Object.values(plan.sizes)) {
    for (const b of blocks) {
      if (b.partId) { b.lesson = titleOf(b.partId); delete b.partId; }
      if (b.concepts) b.concepts = b.concepts.map((id) => { const c = content.conceptCard(id); return { id, title: c?.title || null }; });
    }
  }
  return plan;
}

/** The signed-in part: revision due now, weakest concepts, open mistakes, days practised in the last 7, the streak. */
async function studentToday(userId, now, { states, openMistakes, practice, preview }) {
  const at = new Date(now);
  const today = indianDay(now);
  const due = states.filter((s) => s.due_at && s.due_at <= at).sort((a, b) => a.due_at - b.due_at);
  const memory = { new: 0, weak: 0, due: 0, learning: 0, strong: 0, mastered: 0 };
  const weak = [];
  for (const s of states) {
    const state = memoryState(s, at);
    memory[state] += 1;
    if (state === 'weak') weak.push(s);
  }
  return {
    due: { count: due.length, concepts: due.slice(0, 5).map((s) => conceptView(s, preview)) },
    memory,
    weak: weak.sort(WEAK_ORDER).slice(0, 3).map((s) => conceptView(s, preview)),
    mistakes: { open: openMistakes },
    week: { active: [...Array(7)].map((_, i) => practice.days.has(today - 6 + i)), streak: streakOf(practice.days, today) },
  };
}

async function today(userId, { now = Date.now(), preview = false } = {}) {
  if (!userId) return { sentence: sentenceOfDay(now, { preview }), student: null, plan: await planFor(null, now, { preview }) };
  const [states, openMistakes, progress] = await Promise.all([
    EnglishConceptState.find({ user_id: userId }, { item_history: 0, recent: 0 }).lean(), // at most one per skill, < 400
    EnglishMistake.countDocuments({ user_id: userId, resolved_at: null }),
    EnglishProgress.findOne({ user_id: userId }).lean(),
  ]);
  const practice = await practiceOf(userId, now, progress);
  const order = content.readingOrder(preview);
  const done = order.filter((id) => progress?.parts?.[id]?.completedAt);
  // Before the first finished lesson: a sentence from the first chapter, not from an advanced one.
  const studied = new Set(done.length ? done : order.filter((id) => id.slice(0, 5) === order[0].slice(0, 5)));
  const [student, plan] = await Promise.all([
    studentToday(userId, now, { states, openMistakes, practice, preview }),
    planFor(userId, now, { states, progress, practice, preview }),
  ]);
  return { sentence: sentenceOfDay(now, { preview, studied }) || sentenceOfDay(now, { preview }), student, plan };
}

module.exports = { today, sentenceOfDay, indianDay };
