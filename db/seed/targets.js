'use strict';

/**
 * Which exam categories a question serves. The one place that knows each
 * category's main stage and its suitability rule, shared by the generators, the
 * GK and book loaders and the tagging script.
 */

const catalog = require('./catalog');

/** The first-stage paper each category's practice, mocks and sheets are aimed at. */
const MAIN_TIER = Object.freeze({
  SSC: 'TIER_1',
  BANK: 'PRELIMS',
  WBPSC: 'PRELIMS',
  WB_POST: 'SINGLE',
  WB_POLICE: 'SINGLE',
  WBSETCL: 'SINGLE',
  ASRB: 'PRELIMS',
});

/** Subjects asked only at a later stage: ASRB's Information Technology is the whole of its Mains. */
const LATER_STAGE = Object.freeze({ ASRB: { it: 'MAINS' } });

/** The stage at which a category asks a subject. */
const stageFor = (category, subject) => LATER_STAGE[category]?.[subject] ?? MAIN_TIER[category];

/** Exams set in English: a question written only in Bengali does not serve them. */
const NEEDS_ENGLISH = Object.freeze(['WBSETCL', 'ASRB']);

const hasChapter = (cat, subject, topic) =>
  cat.subjects.some((s) => s.code === subject && s.topics.some((t) => t.code === topic));

/** Categories whose syllabus has this chapter, in catalogue order. */
const categoriesFor = (subject, topic) => catalog.filter((c) => hasChapter(c, subject, topic));

/** exam_targets for a question of this chapter; `english: false` when it has no English text. */
const targetsFor = (subject, topic, { english = true } = {}) =>
  categoriesFor(subject, topic)
    .filter((c) => english || !NEEDS_ENGLISH.includes(c.code))
    .map((c) => ({ category: c.code, tier: stageFor(c.code, subject) }));

module.exports = { LATER_STAGE, MAIN_TIER, NEEDS_ENGLISH, categoriesFor, stageFor, targetsFor };
