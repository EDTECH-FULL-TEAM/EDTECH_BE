'use strict';

/**
 * "আজকের পড়া" (improvement plan §6): what to do today in 15, 30 or 60 minutes. Pure functions: today.service.js
 * reads the student's records and passes them in. Nothing is locked and nothing is a penalty; a block only suggests.
 *
 * Block: { id, minutes, reason, days?, done, isNew, ... } with what it opens:
 *   recall     concepts [{ id, title }]      due and weak skills, already studied
 *   lesson     lesson { partId, title, chapterTitle }
 *   vocabulary (the vocabulary module)
 *   sentence   concepts (one weak skill)  or  paragraph { id, title }
 *   writing    task { id, title }
 *   speaking   spoken { id, title, minutes }
 * `isNew` says that the block can hold rules the student has not studied yet; the page shows that.
 */

const { dayOf, memoryState } = require('./revision.logic');

const SIZES = {
  15: { recall: 5, lesson: 10 },
  30: { recall: 7, lesson: 10, vocabulary: 4, sentence: 4, writing: 5 },
  60: { recall: 10, lesson: 20, vocabulary: 5, sentence: 5, writing: 10, speaking: 10 },
};
const RECALL_SKILLS = { 15: 3, 30: 5, 60: 8 };
const BREAK_DAYS = 7;
const EXAM_ROUTE_DAYS = 90;
const POLICE = /(^|_)(KP|WBP|POLICE|SI)(_|$)/;

/** Skills to recall now, the most forgotten first; one answered wrong yesterday or today before that comes first. */
function recallList(states, now) {
  const at = new Date(now);
  const today = dayOf(now);
  const list = [];
  for (const s of states) {
    if (!s.due_at) continue;
    const due = s.due_at <= at;
    if (!due && memoryState(s, at) !== 'weak') continue;
    const wrongDays = s.last_wrong_at ? today - dayOf(s.last_wrong_at) : null;
    const reason = due && wrongDays === 1 ? 'wrong_yesterday' : due && wrongDays !== null && wrongDays <= 14 ? 'wrong_before' : due ? 'due' : 'weak';
    const late = Math.max(0, today - dayOf(s.due_at));
    list.push({ state: s, reason, due, order: reason === 'wrong_yesterday' ? 1e6 : due ? 1000 + late : 0 });
  }
  return list.sort((a, b) => b.order - a.order || (a.state.mastery || 0) - (b.state.mastery || 0));
}

/**
 * The short route for a student with a near exam. Almost every chapter of the Book touches an exam topic, so this is
 * chosen by hand: sentence basics, the tenses used most, what error spotting and transformation ask, vocabulary and
 * the written paper. The rest of the Book stays open as "more to learn".
 */
const EXAM_ROUTE = [
  'L0-05', 'L0-06', 'L1-06', 'L1-09', 'L1-10', 'L2-02', 'L2-04', 'L2-06', 'L2-08', 'L2-14', 'L3-04', 'L3-10', 'L3-19',
  'L4-01', 'L4-02', 'L4-03', 'L4-04', 'L4-09', 'L4-12', 'L5-02', 'L5-03', 'L5-04', 'L5-05', 'L5-06', 'L6-01', 'L6-04', 'L6-08', 'L6-10',
];
function examChapters(targetExam) {
  const exam = targetExam || '';
  return new Set([...EXAM_ROUTE, POLICE.test(exam) ? 'L6-15' : /MISC/.test(exam) ? 'L6-16' : 'L6-14']);
}

/** Days practised in a row. Today counts once something is done; until then the days up to yesterday are shown. */
function streakOf(days, today) {
  let from = days.has(today) ? today : today - 1;
  let n = 0;
  while (days.has(from)) { n += 1; from -= 1; }
  return n;
}

/** The next lesson: the one left half-read in the last three days, else the first unread one on the student's route. */
function nextLesson({ order, chapterOf, parts, last, route, now }) {
  const unread = (id) => !parts[id]?.completedAt;
  if (last?.part && order.includes(last.part) && unread(last.part) && dayOf(now) - dayOf(last.at) <= 3) return { partId: last.part, reason: 'continue' };
  const onRoute = route && order.find((id) => unread(id) && route.has(chapterOf(id)));
  if (onRoute) return { partId: onRoute, reason: 'exam' };
  const next = order.find(unread);
  return next ? { partId: next, reason: 'next' } : null;
}

/** The writing task: an unfinished draft, else the first task not handed in at a stage the student has reached. */
function nextTask({ stages, level }) {
  const all = stages.flatMap((s) => s.tasks.map((t) => ({ ...t, beside: s.beside })));
  const draft = all.find((t) => t.state?.draft);
  if (draft) return { task: draft, reason: 'draft' };
  const fresh = all.filter((t) => !t.state?.attempts);
  const reached = fresh.find((t) => t.beside <= level);
  if (reached) return { task: reached, reason: 'stage' };
  if (fresh.length) return { task: fresh[0], reason: 'stage', isNew: true };
  const weakest = [...all].sort((a, b) => (a.state.best ?? 0) - (b.state.best ?? 0))[0];
  return weakest ? { task: weakest, reason: 'again' } : null;
}

/** Practice paragraph for the student's level that has not been started, the easiest first. */
function nextParagraph(paragraphs, level) {
  const upTo = level >= 4 ? ['easy', 'medium', 'hard', 'exam'] : level >= 2 ? ['easy', 'medium'] : ['easy'];
  return paragraphs.find((p) => upTo.includes(p.level) && !p.started) || null;
}

/**
 * Plans for all three sizes: { sizes: { 15: [block], 30: […], 60: […] }, suggested, comeback, exam }.
 * `d`: { now, states, order, chapterOf, parts, last, stages, paragraphs, spoken [{ id, title, minutes, done }],
 * days (Set of days with any practice), doneToday { recall, lessons, vocabulary, sentence, writing, speaking }, examDate, targetExam }
 */
function buildPlan(d) {
  const today = dayOf(d.now);
  const lastDay = d.days.size ? Math.max(...d.days) : null;
  const comeback = lastDay !== null && today - lastDay >= BREAK_DAYS;
  const daysLeft = d.examDate ? dayOf(d.examDate) - today : null;
  const nearExam = daysLeft !== null && daysLeft >= 0 && daysLeft <= EXAM_ROUTE_DAYS;
  const route = nearExam ? examChapters(d.targetExam) : null;
  const completed = d.order.filter((id) => d.parts[id]?.completedAt);
  const level = completed.length ? Math.max(...completed.map((id) => Number(id[1]))) : 0;
  const recall = recallList(d.states, d.now);
  const lesson = nextLesson({ ...d, route });
  const writing = nextTask({ stages: d.stages, level });
  const paragraph = nextParagraph(d.paragraphs, level);
  const spoken = d.spoken.find((x) => !x.done) || null;

  const plan = (size) => {
    const time = SIZES[size];
    const picked = recall.slice(0, comeback ? 3 : RECALL_SKILLS[size]);
    const weak = recall.find((x) => !picked.includes(x) && !x.due) || recall.find((x) => !picked.includes(x));
    const blocks = [];
    if (picked.length || d.doneToday.recall) {
      blocks.push({ id: 'recall', reason: comeback ? 'forgotten' : picked[0]?.reason || 'due', concepts: picked.map((x) => x.state.last_concept || x.state.concept), done: d.doneToday.recall > 0, isNew: false });
    }
    if (lesson) blocks.push({ id: 'lesson', reason: lesson.reason, partId: lesson.partId, daysLeft: lesson.reason === 'exam' ? daysLeft : undefined, done: d.doneToday.lessons >= (size === 60 ? 2 : 1), isNew: true });
    if (time.vocabulary) blocks.push({ id: 'vocabulary', reason: 'words', done: d.doneToday.vocabulary, isNew: true });
    if (time.sentence && weak) blocks.push({ id: 'sentence', reason: 'weak', concepts: [weak.state.last_concept || weak.state.concept], done: d.doneToday.sentence || d.doneToday.recall > 1, isNew: false });
    else if (time.sentence && paragraph) blocks.push({ id: 'sentence', reason: 'translate', paragraph: { id: paragraph.id, title: paragraph.title }, done: d.doneToday.sentence, isNew: true });
    if (time.writing && writing) blocks.push({ id: 'writing', reason: writing.reason, task: { id: writing.task.id, title: writing.task.title }, done: d.doneToday.writing, isNew: Boolean(writing.isNew) });
    if (time.speaking && spoken) blocks.push({ id: 'speaking', reason: 'speak', spoken: { id: spoken.id, title: spoken.title, minutes: spoken.minutes }, done: d.doneToday.speaking, isNew: true });
    // Time of a block that has nothing to offer today goes to the lesson.
    const used = blocks.reduce((n, b) => n + time[b.id], 0);
    return blocks.map((b) => ({ ...b, minutes: time[b.id] + (b.id === 'lesson' ? Number(size) - used : 0) }));
  };
  return {
    sizes: Object.fromEntries(Object.keys(SIZES).map((size) => [size, plan(size)])),
    suggested: comeback ? 15 : 30,
    comeback,
    exam: nearExam ? { daysLeft } : null,
  };
}

module.exports = { buildPlan, recallList, examChapters, streakOf, nextLesson, nextTask, SIZES, BREAK_DAYS, EXAM_ROUTE_DAYS };
