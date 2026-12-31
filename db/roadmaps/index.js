'use strict';

/**
 * The study order of an exam: what to learn first, what next, and which model papers belong to
 * it. Used by GET /roadmap/:examCode and, for the student's target exam, by Today's Study
 * (src/services/today.service.js), so the two always name the same next chapter.
 *
 * phases   one after another. Every chapter of the exam's catalogue is in exactly one phase or
 *          in `daily` (test/roadmap.test.js).
 * daily    a second track: a little of it every day beside the phases.
 * papers   sets of model papers, each with the chapters to finish before the first one.
 *
 * The order is our own advice, and the page says so. No board publishes one.
 */
module.exports = Object.freeze({
  WBSETCL_OE: require('./wbsetcl_oe'),
  ASRB_T3_T4_IT: require('./asrb_t3_t4_it'),
});
