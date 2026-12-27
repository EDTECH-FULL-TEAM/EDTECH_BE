'use strict';

/**
 * Full written practice papers, one shape per exam (marks and time of the latest papers seen; see the audit report §5).
 * { id: 'X-C1', exam: 'clerkship'|'misc'|'police', title, minutes, marks, note_bn, sections: [{ marks, minutes, tasks: [task] }] }
 * Two tasks in one section: the student answers one of them. A task is a report (reports.js without help), a précis
 * (precis.js), a passage (passages.js) or 'usage' ({ kind: 'usage', items }); its id is the paper id + '-' + number
 * (+ a / b for a choice). All texts are original.
 * Usage item: { type: 'word'|'fix'|'sentence', bn, en, accept, concept, why_bn, key? }
 *   word: the answer is a word or phrase for the gap ___ or question in `en`; fix: `en` is a wrong sentence, `accept`
 *   its corrections; sentence: write a sentence with `key`, `accept` are samples.
 */
const PAPERS = [...require('./papers-clerkship').PAPERS, ...require('./papers-misc').PAPERS, ...require('./papers-police').PAPERS];
const PAPER_TASKS = PAPERS.flatMap((p) => p.sections.flatMap((s) => s.tasks.map((t) => ({ ...t, stage: null, paper: p.id, minutes: s.minutes, marks: s.marks }))));

module.exports = { PAPERS, PAPER_TASKS };
