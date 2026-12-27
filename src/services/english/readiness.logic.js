'use strict';

/**
 * Why a topic stays weak, and how ready the student is for the exam's English paper (improvement plan §8).
 * Pure functions: readiness.service.js reads the records and passes them in.
 *
 * Only answers and written work count; a finished lesson never does. Every number comes with the evidence behind it,
 * and with too little evidence there is no number at all. It is a practice estimate, not marks.
 *
 * answer: { at, item, concept, skill, type, written, ok, given, right, vocab }  oldest first; skipped = not ok, given null
 * work:   { at, task, title, kind, stage, done, total, checks, errors, words, ms, minutes, seenModel }  oldest first
 * read:   { at, id, title, right, total, ms, minutes }  timed passages, oldest first
 */

const { dayOf, memoryState } = require('./revision.logic');

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const share = (list) => (list.length ? list.filter((a) => a.ok).length / list.length : 0);

// ------------------------------------------------------------------------------------------------ readiness

const LATEST = 40; // answers of a skill that count: the newest, so an old bad start fades
const REPAIR = new Set(['error', 'correct', 'repair', 'change', 'gap']);
const SENTENCE = new Set(['build', 'order']);
const LATE = 1.1; // of the time limit
const NEED = { grammar: 20, vocabulary: 10, memory: 10, translation: 10, sentence: 15, report: 2, precis: 2, passages: 1, reading: 3 };

/** Marks per skill in the exam's English paper (the same papers as db/english/writing/papers*.js). */
const EXAMS = Object.freeze({
  police: { title: { en: 'Police SI Main', bn: 'পুলিশ SI Main' }, marks: { translation: 20, report: 10, sentence: 10, grammar: 10 } },
  clerkship: { title: { en: 'Clerkship Part II', bn: 'Clerkship Part II' }, marks: { translation: 20, report: 15, precis: 15 } },
  misc: { title: { en: 'Miscellaneous Main', bn: 'Miscellaneous Main' }, marks: { report: 40, precis: 40, translation: 40, grammar: 30 } },
});
const SKILLS = ['translation', 'report', 'precis', 'sentence', 'grammar', 'vocabulary', 'memory', 'reading'];

function examOf(targetExam) {
  const code = String(targetExam || '').toUpperCase();
  if (/CLERK/.test(code)) return 'clerkship';
  if (/MISC/.test(code)) return 'misc';
  return /(^|_)(KP|WBP|POLICE|SI)(_|$)/.test(code) ? 'police' : null;
}

/** The first answer the student ever gave to each question: later ones may only show that they remember it. */
function firstAnswers(answers) {
  const seen = new Set();
  return answers.filter((a) => !seen.has(a.item) && seen.add(a.item));
}

/** First answers of a day after the skill had rested for `days` or more: [{ ...answer, gap }]. */
function afterGap(answers, days) {
  const last = new Map();
  const out = [];
  for (const a of answers) {
    const d = dayOf(a.at);
    const before = last.get(a.skill);
    if (before !== undefined && d - before >= days) out.push({ ...a, gap: d - before });
    last.set(a.skill, d);
  }
  return out;
}

const row = (id, { have, need, percent, evidence, note = null }) => ({ id, ready: have >= need, have, need, percent: have >= need ? percent : null, evidence, note });
const answerRow = (id, list, need, extra = {}) => {
  const latest = list.slice(-LATEST);
  return row(id, { have: latest.length, need, percent: pct(latest.filter((a) => a.ok).length, latest.length), evidence: { right: latest.filter((a) => a.ok).length, total: latest.length, answers: latest.slice(-10).reverse() }, ...extra });
};

/** Why a report or précis does not show what the student can do alone in the exam; null when it does. */
function notCounted(w) {
  if (w.seenModel) return 'seen_model';
  if (!w.ms || !w.minutes) return 'no_time';
  if (w.ms > w.minutes * 60000 * LATE) return 'late';
  return w.checks?.some((c) => c.id === 'length' && !c.ok) ? 'length' : null;
}
/** Half for the points used, a quarter each for the parts of the text and for language. 0 to 1. */
function workScore(w) {
  const parts = (w.checks || []).filter((c) => c.id !== 'length');
  const rate = w.words ? (w.errors / w.words) * 100 : 100;
  const language = rate <= 2 ? 1 : rate <= 6 ? 0.6 : 0.2;
  return 0.5 * (w.total ? w.done / w.total : 0) + 0.25 * (parts.length ? parts.filter((c) => c.ok).length / parts.length : 1) + 0.25 * language;
}
function workRow(id, list, need) {
  const works = list.map((w) => ({ ...w, not: notCounted(w), score: Math.round(workScore(w) * 100) }));
  const counted = works.filter((w) => !w.not).slice(-4);
  const percent = counted.length ? Math.round(counted.reduce((n, w) => n + w.score, 0) / counted.length) : null;
  return row(id, { have: counted.length, need, percent, evidence: { works: works.slice(-6).reverse() } });
}

/** Timed passages: only the first try at each counts (later ones may show memory), and only within the time. */
function readingRow(reads) {
  const seen = new Set();
  const works = reads.map((r) => {
    const again = seen.has(r.id);
    seen.add(r.id);
    return { task: r.id, title: r.title, score: pct(r.right, r.total), not: again ? 'again' : r.ms > r.minutes * 60000 * LATE ? 'late' : null, right: r.right, total: r.total };
  });
  const counted = works.filter((w) => !w.not).slice(-5);
  const sum = (k) => counted.reduce((n, w) => n + w[k], 0);
  return row('reading', { have: counted.length, need: NEED.reading, percent: pct(sum('right'), sum('total')), evidence: { works: works.slice(-6).reverse().map(({ right, total, ...w }) => w) } });
}

function buildReadiness({ answers = [], works = [], reads = [], exam = 'police' }) {
  const first = firstAnswers(answers);
  const rested = afterGap(answers, 7);
  const passages = works.filter((w) => w.kind === 'passage' && !w.seenModel);
  const latestPassages = passages.slice(-4);

  // Translation: single sentences and whole passages, sentence by sentence.
  const single = first.filter((a) => a.type === 'translate').slice(-LATEST);
  const sum = (list, k) => list.reduce((n, w) => n + w[k], 0);
  const right = single.filter((a) => a.ok).length + sum(latestPassages, 'done');
  const total = single.length + sum(latestPassages, 'total');
  const translation = row('translation', {
    have: total,
    need: NEED.translation,
    percent: pct(right, total),
    evidence: { right, total, answers: single.slice(-6).reverse(), works: latestPassages.map((w) => ({ ...w, not: null, score: pct(w.done, w.total) })).reverse() },
  });
  if (latestPassages.length < NEED.passages) Object.assign(translation, { ready: false, percent: null, note: 'passage' });

  const long = afterGap(answers, 30);
  const rows = {
    translation,
    report: workRow('report', works.filter((w) => w.stage === 6 || (w.paper && ['newspaper', 'official'].includes(w.kind))), NEED.report),
    precis: workRow('precis', works.filter((w) => w.kind === 'precis'), NEED.precis),
    sentence: answerRow('sentence', first.filter((a) => SENTENCE.has(a.type)), NEED.sentence),
    grammar: answerRow('grammar', first.filter((a) => REPAIR.has(a.type) && !a.vocab), NEED.grammar),
    vocabulary: answerRow('vocabulary', rested.filter((a) => a.vocab && a.written), NEED.vocabulary),
    memory: answerRow('memory', rested, NEED.memory),
    reading: readingRow(reads),
  };
  rows.memory.evidence.long = { right: long.filter((a) => a.ok).length, total: long.length };

  const { marks, title } = EXAMS[exam];
  const skills = SKILLS.map((id) => ({ ...rows[id], marks: marks[id] || 0 }));
  const paper = skills.filter((s) => s.marks);
  const all = paper.reduce((n, s) => n + s.marks, 0);
  const tested = paper.filter((s) => s.ready).reduce((n, s) => n + s.marks, 0);
  // Where practice pays most: marks still to win; an untested skill counts as fully open.
  const next = [...paper].sort((a, b) => b.marks * (100 - (b.percent ?? 0)) - a.marks * (100 - (a.percent ?? 0)))[0];
  return {
    exam: { id: exam, title },
    // No overall figure until every skill of the paper has evidence: an untested report must not hide behind good grammar.
    overall: tested === all ? Math.round(paper.reduce((n, s) => n + s.marks * s.percent, 0) / all) : null,
    marks: { tested, total: all },
    next: next.id,
    skills,
  };
}

// ------------------------------------------------------------------------------------------------ why a topic is weak

const MIN_ANSWERS = 5;
const MIN_DAYS = 2;
const RECENT = 12; // latest answers of a topic that are looked at

/** Letters to change to get from a to b (stops mattering above 2). */
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    for (let j = 1; j <= b.length; j += 1) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const wordsOf = (s) => String(s || '').toLowerCase().match(/[a-z']+/g) || [];

/** What kind of wrong answer this is: 'spelling', 'word' (another word was needed) or null. `known`: every English word of the course. */
function slipOf(given, right, known) {
  const g = wordsOf(given);
  const r = wordsOf(right);
  if (!g.length || g.length !== r.length) return null;
  const wrong = g.map((w, i) => [w, r[i]]).filter(([a, b]) => a !== b);
  if (wrong.length !== 1) return null;
  const [[a, b]] = wrong;
  if (!known.has(a)) return a.length > 2 && distance(a, b) <= 2 ? 'spelling' : null;
  // Two known words that share their beginning are forms of one word (go / goes): grammar, not vocabulary.
  return a.length > 3 && b.length > 3 && a.slice(0, 3) !== b.slice(0, 3) && distance(a, b) > 2 ? 'word' : null;
}

/**
 * The likely cause for one topic, or null without enough evidence (5 answers on 2 days) or a clear pattern.
 * `inText`: how often its mistake was found in the student's own paragraphs and reports.
 */
function causeOf(list, { inText = 0, known = new Set() } = {}) {
  const recent = list.slice(-RECENT);
  const days = [...new Set(list.map((a) => dayOf(a.at)))]; // of all answers: a long quiz may fill `recent` in one day
  if (recent.length < MIN_ANSWERS || days.length < MIN_DAYS) return null;
  const chosen = recent.filter((a) => !a.written);
  const written = recent.filter((a) => a.written);
  const wrong = recent.filter((a) => !a.ok);
  const evidence = {
    chosen: { right: chosen.filter((a) => a.ok).length, total: chosen.length },
    written: { right: written.filter((a) => a.ok).length, total: written.length },
    days: days.length,
    inText,
    examples: wrong.filter((a) => a.given).slice(-3).reverse().map(({ given, right }) => ({ given, right })),
  };
  const found = (cause) => ({ cause, evidence });

  if (share(recent) >= 0.7) return inText >= 2 ? found('in_text') : null;
  if (share(recent) > 0.6) return null;
  const slips = wrong.filter((a) => a.written && a.given).map((a) => slipOf(a.given, a.right, known));
  for (const kind of ['spelling', 'word']) {
    const n = slips.filter((s) => s === kind).length;
    if (n >= 3 && n >= wrong.length / 2) return found(kind);
  }
  if (chosen.length >= 3 && written.length >= 3 && share(chosen) >= 0.7 && share(written) < 0.5) return found('apply');
  const rested = afterGap(list, 3).slice(-4);
  const opening = list.filter((a) => dayOf(a.at) === dayOf(list[0].at));
  if (opening.length >= 2 && share(opening) >= 0.6 && rested.length && share(rested) < 0.5) return found('forgotten');
  if (share(opening) < 0.5 && share(recent) < 0.5) return found('not_understood');
  return null;
}

/** Topics that are weak (or right in questions but wrong in the student's own text) and why, most mistakes first. */
function buildDiagnosis({ answers = [], states = new Map(), inText = new Map(), known = new Set(), now, limit = 8 }) {
  const bySkill = new Map();
  for (const a of answers) {
    if (!bySkill.has(a.skill)) bySkill.set(a.skill, []);
    bySkill.get(a.skill).push(a);
  }
  const topics = [];
  let waiting = 0; // wrong at least twice and mostly wrong, but not enough answers to say why
  for (const [skill, list] of bySkill) {
    const n = inText.get(skill) || 0;
    const weak = ['weak', 'due'].includes(memoryState(states.get(skill), now)) || share(list.slice(-RECENT)) <= 0.6;
    if (!weak && n < 2) continue;
    const hit = causeOf(list, { inText: n, known });
    if (hit) topics.push({ skill, concept: list.at(-1).concept, ...hit, wrong: list.slice(-RECENT).filter((a) => !a.ok).length });
    else if (list.slice(-RECENT).filter((a) => !a.ok).length >= 2 && share(list.slice(-RECENT)) <= 0.6) waiting += 1;
  }
  return { topics: topics.sort((a, b) => b.wrong - a.wrong || a.skill.localeCompare(b.skill)).slice(0, limit), waiting };
}

module.exports = { buildReadiness, buildDiagnosis, causeOf, slipOf, examOf, firstAnswers, afterGap, notCounted, workScore, EXAMS, NEED };
