'use strict';

/**
 * Stage 7: précis (W7-01..W7-12), from about 100 to 280 words of original prose.
 * { id, stage: 7, kind: 'precis', title, topic, minutes, situation_bn, source, points: [{ bn, en, keys }], model: { title, text }, notes_bn }
 * `source` is the passage (paragraphs separated by a blank line); `points` are its main ideas, matched like report points.
 */
module.exports = { PRECIS_TASKS: [...require('./precis-a').TASKS, ...require('./precis-b').TASKS] };
