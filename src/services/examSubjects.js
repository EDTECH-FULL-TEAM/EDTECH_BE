'use strict';

/**
 * Subjects that only one exam category asks for (Bengali and MS Office for WBSETCL, agriculture
 * for ASRB), and chapters that ASRB alone adds to a shared subject (geometry, trigonometry,
 * charts in Math). They appear in a student's progress lists only when they matter to that
 * student: the student has answered there, or their target exam belongs to that category.
 * Everyone else's lists stay as they were.
 */

const mongoose = require('mongoose');
const catalog = require('../../db/seed/catalog');
const { categoriesFor } = require('../../db/seed/targets');
const { User } = require('../models');

const EXAM_ONLY = (() => {
  const by = new Map();
  for (const c of catalog) for (const s of c.subjects) by.set(s.code, [...(by.get(s.code) ?? []), c.code]);
  return new Map([...by].filter(([, cats]) => cats.length === 1).map(([subject, cats]) => [subject, cats[0]]));
})();

/** Categories whose own chapters in a shared subject stay out of other students' lists. */
const OWN_CHAPTERS = ['ASRB', 'WBSETCL'];
const EXAM_ONLY_CHAPTERS = (() => {
  const by = new Map();
  for (const c of catalog) for (const s of c.subjects) for (const t of s.topics) by.set(`${s.code}.${t.code}`, [...(by.get(`${s.code}.${t.code}`) ?? []), c.code]);
  return new Map([...by]
    .filter(([key, cats]) => cats.length === 1 && OWN_CHAPTERS.includes(cats[0]) && !EXAM_ONLY.has(key.split('.')[0]))
    .map(([key, cats]) => [key, cats[0]]));
})();

/** The exam codes a chapter of a shared subject is for, or null when it is for everyone. */
function onlyForExams(subject, topic) {
  const cat = EXAM_ONLY_CHAPTERS.get(`${subject}.${topic}`);
  return cat ? catalog.find((c) => c.code === cat).exams.map((e) => e.code) : null;
}

/** The category whose question pool a Learn chapter practises: WBPSC, or the first one that asks the chapter. */
function practiceCategory(subject, topic) {
  const codes = categoriesFor(subject, topic).map((c) => c.code);
  return codes.includes('WBPSC') ? 'WBPSC' : codes[0] ?? 'WBPSC';
}

const categoryOfExam = (code) => catalog.find((c) => c.exams.some((e) => e.code === code))?.code ?? null;

/** Pure: the exam-only subjects to leave out. */
function hiddenFor({ answered = new Set(), targetExam = null } = {}) {
  const category = targetExam && categoryOfExam(targetExam);
  return new Set([...EXAM_ONLY].filter(([subject, cat]) => !answered.has(subject) && cat !== category).map(([subject]) => subject));
}

/** Pure: the exam-only chapters of shared subjects ("quant.geometry") to leave out. */
function hiddenChaptersFor({ answered = new Set(), targetExam = null } = {}) {
  const category = targetExam && categoryOfExam(targetExam);
  return new Set([...EXAM_ONLY_CHAPTERS].filter(([key, cat]) => !answered.has(key) && cat !== category).map(([key]) => key));
}

/**
 * Which chapters to leave out of this student's lists.
 * @param {{ subject: string, topic: string }[]} answered chapters the student has answered questions in
 * @returns {Promise<(row: { subject: string, topic: string }) => boolean>} true: leave it out
 */
async function hiddenRows(userId, answered) {
  const user = mongoose.isValidObjectId(userId) ? await User.findById(userId).select('target_exam').lean() : null;
  const targetExam = user?.target_exam ?? null;
  const subjects = hiddenFor({ answered: new Set(answered.map((a) => a.subject)), targetExam });
  const chapters = hiddenChaptersFor({ answered: new Set(answered.map((a) => `${a.subject}.${a.topic}`)), targetExam });
  return ({ subject, topic }) => subjects.has(subject) || chapters.has(`${subject}.${topic}`);
}

/** A subject's chapters without the ones only another exam asks. */
async function chaptersFor(userId, chapters, subject, answers) {
  if (!chapters.some((c) => EXAM_ONLY_CHAPTERS.has(`${subject}.${c.topic}`))) return chapters;
  const hidden = await hiddenRows(userId, answers);
  return chapters.filter((c) => !hidden({ subject, topic: c.topic }) || EXAM_ONLY.has(subject));
}

module.exports = { chaptersFor, EXAM_ONLY, EXAM_ONLY_CHAPTERS, onlyForExams, hiddenFor, hiddenChaptersFor, hiddenRows, practiceCategory };
