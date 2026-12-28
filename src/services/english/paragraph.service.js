'use strict';

/**
 * Paragraph translation practice (Sentence Builder, /english/write): list, read and check sentence by sentence.
 * NO AI: an answer is right when it matches one of the sentence's accepted answers (normalize.js forgives case,
 * final punctuation, commas and contractions). A wrong answer is explained by
 *   1. the word diff to the nearest accepted answer, turned into Bengali explanations by explainDiff() (missing
 *      article, wrong preposition, am/is/are, -s, word form, spelling, word order, missing or extra word), and
 *   2. the offline rules checker (ai/rules.js), which finds common grammar mistakes in the student's own words.
 * For a signed-in student the mistakes go into the mistake notebook and spaced revision, like the Sentence Builder.
 */

const AppError = require('../../utils/AppError');
const { PARAGRAPHS: PRACTICE } = require('../../../db/english/paragraphs');
const { PASSAGES } = require('../../../db/english/writing/passages');
const { PAPER_TASKS } = require('../../../db/english/writing/papers');
const { normalize, matches } = require('./normalize');
const { sameSentence, sameInOtherWords, maybeRight } = require('./loose');
const { wordDiff } = require('./grading');
const { analyzeRules } = require('./ai/rules');
const content = require('./content');
const { lessonFor } = require('./mistake.service');

const LEVELS = ['easy', 'medium', 'hard', 'exam', 'passage'];
const PARAGRAPHS = [...PRACTICE, ...PASSAGES];
const MAX_TEXT = 500;
// Passages of the practice papers can be opened by id but are not in the list: seeing them early would spoil the paper.
const BY_ID = new Map([...PARAGRAPHS, ...PAPER_TASKS.filter((t) => t.kind === 'passage')].map((p) => [p.id, p]));

const ARTICLES = new Set(['a', 'an', 'the']);
const PREPOSITIONS = new Set(['in', 'on', 'at', 'to', 'into', 'onto', 'for', 'of', 'with', 'by', 'from', 'about', 'through', 'over', 'under', 'between', 'among', 'during', 'since', 'till', 'until', 'towards', 'across', 'after', 'before', 'without', 'within', 'near', 'behind', 'around']);
const BE = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being']);
const AUX = new Set(['do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must']);

/** Edit distance between two short words (spelling slips). */
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j += 1) d[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

const sameStem = (a, b) => a.length > 2 && b.length > 2 && (a.startsWith(b) || b.startsWith(a) || a.slice(0, 3) === b.slice(0, 3));
const quote = (s) => `"${s}"`;

/** One changed spot (the student's extra words → the right missing words) explained in Bengali. */
function explainChunk(extra, missing) {
  const wrong = extra.join(' ');
  const right = missing.join(' ');
  const one = extra.length === 1 && missing.length === 1;
  const all = (list, set) => list.length > 0 && list.every((x) => set.has(x));

  if (!extra.length && all(missing, ARTICLES)) {
    return { kind: 'article', wrong: '', right, explain_bn: `${quote(right)} বাদ পড়েছে। ইংরেজিতে গণনাযোগ্য একবচন বিশেষ্যের আগে a / an, আর নির্দিষ্ট জিনিসের আগে the বসে — বাংলায় এমন শব্দ নেই বলে এটা প্রায়ই বাদ যায়।` };
  }
  if (!missing.length && all(extra, ARTICLES)) {
    return { kind: 'article', wrong, right: '', explain_bn: `${quote(wrong)} এখানে লাগবে না। সাধারণ অর্থে বলা বহুবচন বা অগণনীয় বিশেষ্য, খাবারের নাম (breakfast), home, bed — এসবের আগে আর্টিকেল বসে না।` };
  }
  if (one && ARTICLES.has(extra[0]) && ARTICLES.has(missing[0])) {
    return { kind: 'article', wrong, right, explain_bn: `${quote(wrong)} নয়, ${quote(right)}। a / an বেছে নিতে পরের শব্দের প্রথম ধ্বনি শোনো (an hour, a university); নির্দিষ্ট জিনিস হলে the।` };
  }
  if (one && PREPOSITIONS.has(extra[0]) && PREPOSITIONS.has(missing[0])) {
    return { kind: 'preposition', wrong, right, explain_bn: `প্রিপোজিশন ভুল: ${quote(wrong)} নয়, ${quote(right)}। বাংলার "-এ / -তে / -র" সবসময় একই ইংরেজি প্রিপোজিশন হয় না — শব্দটার সঙ্গে কোনটা বসে, তা মনে রাখতে হয়।` };
  }
  if (!missing.length && all(extra, PREPOSITIONS)) {
    return { kind: 'preposition', wrong, right: '', explain_bn: `${quote(wrong)} বাড়তি। কিছু শব্দের পরে প্রিপোজিশন বসে না — যেমন go home, reach the station, discuss the plan।` };
  }
  if (!extra.length && all(missing, PREPOSITIONS)) {
    return { kind: 'preposition', wrong: '', right, explain_bn: `প্রিপোজিশন ${quote(right)} বাদ পড়েছে। বাংলায় বিভক্তি শব্দের গায়ে থাকে, ইংরেজিতে আলাদা প্রিপোজিশন লিখতে হয়।` };
  }
  if (one && BE.has(extra[0]) && BE.has(missing[0])) {
    return { kind: 'be', wrong, right, explain_bn: `${quote(wrong)} নয়, ${quote(right)}। কর্তা আর কাল মিলিয়ে be-ক্রিয়া বাছো: I → am / was; he, she, it, একবচন → is / was; we, you, they, বহুবচন → are / were।` };
  }
  if (!extra.length && all(missing, BE)) {
    return { kind: 'be', wrong: '', right, explain_bn: `${quote(right)} বাদ পড়েছে। বাংলায় "হয় / আছে" অনেক সময় উহ্য থাকে ("আমার বাবা কৃষক"), কিন্তু ইংরেজি বাক্যে ক্রিয়া লাগবেই — is / am / are।` };
  }
  if (!extra.length && all(missing, AUX)) {
    return { kind: 'aux', wrong: '', right, explain_bn: `সাহায্যকারী ক্রিয়া ${quote(right)} বাদ পড়েছে। কাল আর অর্থ বোঝাতে এটা লাগে (না-বাচকে do / does / did, পুরো হওয়া কাজে have / has, ভবিষ্যতে will)।` };
  }
  if (one && AUX.has(extra[0]) && AUX.has(missing[0])) {
    return { kind: 'aux', wrong, right, explain_bn: `${quote(wrong)} নয়, ${quote(right)}। কর্তা আর কাল দেখে সাহায্যকারী ক্রিয়া বাছো — he / she / it → does / has; অতীত → did / had।` };
  }
  if (one && (missing[0] === `${extra[0]}s` || missing[0] === `${extra[0]}es` || extra[0] === `${missing[0]}s` || extra[0] === `${missing[0]}es`)) {
    const add = missing[0].length > extra[0].length;
    return { kind: 'ending', wrong, right, explain_bn: add
      ? `${quote(right)} — শেষে -s / -es লাগবে। কর্তা he / she / it বা একজন মানুষ হলে present-এ ক্রিয়ার শেষে -s বসে; বহুবচন বিশেষ্যেও -s।`
      : `${quote(right)} — এখানে -s লাগবে না। I / we / you / they বা বহুবচন কর্তার সঙ্গে ক্রিয়ার মূল রূপ বসে; একবচন বিশেষ্যেও -s নয়।` };
  }
  const prefix = one && (extra[0].startsWith(missing[0]) || missing[0].startsWith(extra[0]));
  if (one && !prefix && extra[0].length > 3 && distance(extra[0], missing[0]) <= 2) {
    return { kind: 'spelling', wrong, right, explain_bn: `বানান: ${quote(wrong)} নয়, ${quote(right)}।` };
  }
  if (one && sameStem(extra[0], missing[0])) {
    return { kind: 'form', wrong, right, explain_bn: `শব্দের রূপ ভুল: ${quote(wrong)} নয়, ${quote(right)}। বাক্যের কাল (অতীত, বর্তমান, পুরো হওয়া কাজ) আর কর্তা দেখে ক্রিয়ার রূপ বাছো — V1, V2, V3 বা -ing।` };
  }
  if (one && distance(extra[0], missing[0]) <= 1) {
    return { kind: 'spelling', wrong, right, explain_bn: `বানান: ${quote(wrong)} নয়, ${quote(right)}।` };
  }
  if (!missing.length) return { kind: 'extra', wrong, right: '', explain_bn: `${quote(wrong)} বাড়তি — বাংলা থেকে শব্দে শব্দে অনুবাদ করলে এমন শব্দ ঢুকে পড়ে। বাদ দিলে বাক্যটা ঠিক হয়।` };
  if (!extra.length) return { kind: 'missing', wrong: '', right, explain_bn: `${quote(right)} বাদ পড়েছে। বাংলা বাক্যের অর্থ পুরো আনতে এটা লাগবে।` };
  return { kind: 'word', wrong, right, explain_bn: `${quote(wrong)}-এর জায়গায় ${quote(right)} বসবে — এই অর্থে ইংরেজিতে এভাবেই বলা হয়।` };
}

/**
 * Bengali explanations for the differences between the student's answer and an accepted answer (both normalised).
 * Same words in another order → one word-order explanation.
 */
function explainDiff(diff) {
  const extraAll = diff.filter((d) => d.op === 'extra').map((d) => d.word).sort();
  const missingAll = diff.filter((d) => d.op === 'missing').map((d) => d.word).sort();
  if (extraAll.length > 0 && extraAll.join(' ') === missingAll.join(' ')) {
    return [{ kind: 'order', wrong: '', right: '', explain_bn: 'শব্দগুলো ঠিক, কিন্তু ক্রম ভুল। ইংরেজির মূল ক্রম: কর্তা + ক্রিয়া + কর্ম + স্থান + সময় (বাংলায় ক্রিয়া শেষে বসে, ইংরেজিতে কর্তার ঠিক পরে)।' }];
  }
  const out = [];
  let extra = [];
  let missing = [];
  const flush = () => {
    if (extra.length || missing.length) out.push(explainChunk(extra, missing));
    extra = [];
    missing = [];
  };
  for (const d of diff) {
    if (d.op === 'same') flush();
    else if (d.op === 'extra') extra.push(d.word);
    else missing.push(d.word);
  }
  flush();
  return out;
}

/** The accepted answer nearest to the student's, by number of changed words. */
function nearestAnswer(text, accept) {
  const g = normalize(text);
  let best = null;
  for (const answer of accept) {
    const diff = wordDiff(g, normalize(answer));
    const cost = diff.filter((d) => d.op !== 'same').length;
    if (!best || cost < best.cost) best = { answer, diff, cost };
  }
  return best;
}

function find(id) {
  const p = BY_ID.get(id);
  if (!p) throw AppError.notFound('PARAGRAPH_NOT_FOUND', 'Paragraph not found');
  return p;
}

const card = (p) => ({ id: p.id, level: p.level, title: p.title, topic: p.topic, count: p.sentences.length });

function listParagraphs() {
  return { levels: LEVELS, paragraphs: PARAGRAPHS.map(card) };
}

/** A paragraph to read and practise: Bengali sentences, word help and hints — never the answers. */
function getParagraph(id) {
  const p = find(id);
  const i = PARAGRAPHS.indexOf(p);
  return {
    ...card(p),
    words: p.words,
    sentences: p.sentences.map((x, n) => ({ index: n, bn: x.bn, hint_bn: x.hint_bn })),
    next: i >= 0 && PARAGRAPHS[i + 1] ? card(PARAGRAPHS[i + 1]) : null,
  };
}

/** The whole English paragraph (model answers), for the summary after practice. */
function modelParagraph(id) {
  const p = find(id);
  return { id: p.id, en: p.sentences.map((x) => x.accept[0]).join(' '), sentences: p.sentences.map((x) => ({ bn: x.bn, en: x.accept[0], also: x.accept.slice(1) })) };
}

/**
 * Check one sentence. Returns { verdict: correct | close | wrong, answer (nearest correct way), model, alternatives,
 * diff, mistakes [{ kind, wrong, right, explain_bn }], tips (capitals, full stop), lesson }.
 * For signed-in students, `record(analysis)` stores the mistakes for the notebook and revision, and
 * `recordRight(concept, itemId)` counts a correct sentence towards remembering its concept.
 */
async function checkSentence(id, index, text, options = {}) {
  const p = find(id);
  const sentence = p.sentences[index];
  if (!sentence) throw AppError.notFound('SENTENCE_NOT_FOUND', 'Sentence not found');
  return judgeSentence(sentence, `${p.id}-${index}`, index, text, options);
}

/**
 * The same check for any sentence with accepted answers { bn, accept, concept, hint_bn } (also the writing path).
 * `maybe`: another natural wording that the list does not have; it is not called a mistake and not recorded as one.
 */
async function judgeSentence(sentence, itemId, index, text, { record = null, recordRight = null, preview = false } = {}) {
  const given = String(text || '').slice(0, MAX_TEXT).trim();
  const rules = analyzeRules({ text: given }).errors;
  const tips = rules.filter((e) => e.category === 'punctuation').map((e) => ({ wrong: e.wrong, right: e.right, explain_bn: e.explain_bn }));
  const lesson = lessonFor(sentence.concept, null, preview);
  const base = {
    index,
    model: sentence.accept[0],
    alternatives: sentence.accept.slice(1),
    concept: content.conceptCard(sentence.concept),
    lesson: lesson ? { partId: lesson.partId, chapterId: lesson.chapterId } : null,
    tips,
  };

  const item = { accept: sentence.accept, prompt: { bn: sentence.bn }, concept: sentence.concept };
  if (given && (matches(given, sentence.accept) || sameSentence(given, item) || sameInOtherWords(given, item))) {
    if (recordRight) await recordRight(sentence.concept, itemId);
    return { ...base, verdict: 'correct', answer: sentence.accept.find((a) => matches(given, [a])) || sentence.accept[0], diff: [], mistakes: [] };
  }

  const near = nearestAnswer(given, sentence.accept);
  if (given && maybeRight(given, item)) {
    return { ...base, verdict: 'close', maybe: true, answer: near.answer, diff: near.diff, mistakes: [] };
  }
  const fromDiff = explainDiff(near.diff);
  // Grammar mistakes the rules checker is sure of, in the student's own words (not already explained by the diff).
  const grammar = rules
    .filter((e) => e.severity === 'error' && !tips.some((t) => t.wrong === e.wrong && t.right === e.right))
    .filter((e) => !fromDiff.some((d) => d.wrong && e.wrong && d.wrong.toLowerCase() === String(e.wrong).toLowerCase()))
    .map((e) => ({ kind: 'grammar', wrong: e.wrong, right: e.right, explain_bn: e.explain_bn || e.rule_bn, concept: e.concept }));
  const mistakes = [...fromDiff, ...grammar];
  const verdict = given && near.cost <= 2 ? 'close' : 'wrong';

  if (record && given) {
    const errors = [
      { severity: 'error', concept: sentence.concept, wrong: given.slice(0, 200), right: near.answer, explain_bn: mistakes[0]?.explain_bn || sentence.hint_bn },
      ...grammar.filter((g) => g.concept && g.concept !== sentence.concept).map((g) => ({ severity: 'error', concept: g.concept, wrong: g.wrong, right: g.right, explain_bn: g.explain_bn })),
    ];
    await record({ original: `${sentence.bn} → ${given}`.slice(0, 300), errors });
  }
  return { ...base, verdict, answer: near.answer, diff: near.diff, mistakes };
}

module.exports = { find, card, judgeSentence, listParagraphs, getParagraph, modelParagraph, checkSentence, explainDiff, nearestAnswer, LEVELS };
