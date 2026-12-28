'use strict';

/**
 * Subjects that only one exam category asks for (Bengali and MS Office for WBSETCL). Their
 * chapters appear in a student's progress lists only when they matter to that student: the
 * student has answered in the subject, or their target exam belongs to that category.
 * Everyone else's lists stay as they were.
 */

const mongoose = require('mongoose');
const catalog = require('../../db/seed/catalog');
const { User } = require('../models');

const EXAM_ONLY = (() => {
  const by = new Map();
  for (const c of catalog) for (const s of c.subjects) by.set(s.code, [...(by.get(s.code) ?? []), c.code]);
  return new Map([...by].filter(([, cats]) => cats.length === 1).map(([subject, cats]) => [subject, cats[0]]));
})();

const categoryOfExam = (code) => catalog.find((c) => c.exams.some((e) => e.code === code))?.code ?? null;

/** Pure: the exam-only subjects to leave out. */
function hiddenFor({ answered = new Set(), targetExam = null } = {}) {
  const category = targetExam && categoryOfExam(targetExam);
  return new Set([...EXAM_ONLY].filter(([subject, cat]) => !answered.has(subject) && cat !== category).map(([subject]) => subject));
}

/** @param {Set<string>} answered subjects the student has answered questions in */
async function hiddenSubjects(userId, answered) {
  if ([...EXAM_ONLY.keys()].every((s) => answered.has(s))) return new Set();
  const user = mongoose.isValidObjectId(userId) ? await User.findById(userId).select('target_exam').lean() : null;
  return hiddenFor({ answered, targetExam: user?.target_exam ?? null });
}

module.exports = { EXAM_ONLY, hiddenFor, hiddenSubjects };
