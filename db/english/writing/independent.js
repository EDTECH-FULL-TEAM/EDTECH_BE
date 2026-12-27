'use strict';

/**
 * Stage 6: independent reports (W6-01..W6-16), with the points only, as in the exam. Same shape as reports.js, but
 * without help, starters, questions or outline: { id, stage: 6, kind, title, topic, minutes, words, situation_bn,
 * reporter, points, model, notes_bn }.
 */
module.exports = { INDEPENDENT_TASKS: [...require('./independent-a').TASKS, ...require('./independent-b').TASKS] };
