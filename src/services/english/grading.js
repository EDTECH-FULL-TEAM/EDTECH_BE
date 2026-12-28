'use strict';

/**
 * Grading of English Book practice items (roadmap §6, P3-01). Pure: no database, no clock, no randomness except the
 * injectable `rng` of toPublic(). The quiz service (P3-02) calls these; answers never leave the server before grading.
 *
 * Responses by item type:
 *   mcq                              { choice: <option index> }
 *   fill                             { text } — or { choice } when the item has options
 *   correct · translate · build      { text }
 *   error                            { segment: <segment index> }
 *   order                            { words: [<tile>, …] }
 * Game items (games.logic.js, db/english/games):
 *   repair                           { segment, text }  the wrong part, typed correctly
 *   forms                            { texts: [V2, V3] }
 *   gap · change                     { text }
 *   free                             { text }  the student's own ending: known mistakes are shown, nothing is counted
 *   pos_name · pos_tap · pos_label · pos_pair   see pos.grading.js
 * A missing, empty or malformed response counts as skipped (never as an error), so a half-filled quiz still grades.
 */

const crypto = require('node:crypto');
const { normalize, matches } = require('./normalize');
const { sameSentence, sameInOtherWords, maybeRight } = require('./loose');
const { analyzeRules } = require('./ai/rules');
const pos = require('./pos.grading');

const TYPED = new Set(['fill', 'correct', 'translate', 'build', 'gap', 'change']);
const WRITTEN = new Set([...TYPED, 'repair', 'forms', 'free']);
const OPEN = new Set(['translate', 'build']);
const MAX_TEXT = 500;

const isIndex = (n, length) => Number.isInteger(n) && n >= 0 && n < length;
const text = (s) => (typeof s === 'string' ? s.slice(0, MAX_TEXT).trim() : '');
const words = (s) => (s ? s.split(' ') : []);

/** Word-level diff of `given` against `target` (both normalised): [{ word, op: 'same' | 'missing' | 'extra' }]. */
function wordDiff(given, target) {
  const a = words(given);
  const b = words(target);
  // Longest common subsequence table, filled from the end.
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push({ word: a[i], op: 'same' });
      i += 1;
      j += 1;
    } else if (j < b.length && (i === a.length || L[i][j + 1] >= L[i + 1][j])) {
      out.push({ word: b[j], op: 'missing' });
      j += 1;
    } else {
      out.push({ word: a[i], op: 'extra' });
      i += 1;
    }
  }
  return out;
}

const changes = (diff) => diff.filter((d) => d.op !== 'same').length;

/** The accepted answer nearest to what the student wrote, with the word diff to it. */
function nearest(given, accepted) {
  const g = normalize(given);
  let best = null;
  for (const answer of accepted) {
    const diff = wordDiff(g, normalize(answer));
    const cost = changes(diff);
    if (!best || cost < best.cost) best = { answer, diff, cost };
  }
  return best && { answer: best.answer, diff: best.diff };
}

/** What the student sees after answering: the right answer and why. Same shape whether right, wrong or skipped. */
function reveal(item) {
  const base = { explain: item.explain?.bn || '' };
  switch (item.type) {
    case 'mcq':
      return { ...base, answer: item.answer, option: item.options[item.answer] };
    case 'error':
      return { ...base, segment: item.wrong, fix: item.fix };
    case 'order':
      return { ...base, words: item.answer, ...(item.accept && { answer: item.accept[0] }) };
    case 'repair':
      return { ...base, segment: item.wrong, fix: item.fix };
    case 'forms':
      return { ...base, forms: item.accept };
    default:
      return { ...base, answer: item.accept[0], accept: item.accept };
  }
}

/**
 * Grade one item. Returns { itemId, concept, type, correct, skipped, unsure?, reveal, feedback? }.
 * unsure (translate and build only): not in the accepted list, but it may still be right (loose.js). It counts
 * neither for nor against the student.
 * otherWords: right, but in other words than ours (wrong for incorrect): the screen shows our sentence as well.
 * feedback: mcq → { whyWrong } for the chosen wrong option; typed items → { nearest, diff } when wrong;
 * error → { chosen } segment text; order → { given } words.
 */
function gradeItem(item, response) {
  if (!item || typeof item !== 'object') throw new TypeError('gradeItem: item is required');
  if (pos.isPos(item)) return pos.grade(item, response);
  const r = response && typeof response === 'object' ? response : {};
  const result = { itemId: item.id, concept: item.concept, type: item.type, correct: false, skipped: false };
  const done = (correct, feedback) => ({ ...result, correct, ...(feedback && !correct && { feedback }), reveal: reveal(item) });
  const skip = () => ({ ...result, skipped: true, reveal: reveal(item) });

  switch (item.type) {
    case 'mcq': {
      if (!isIndex(r.choice, item.options.length)) return skip();
      return done(r.choice === item.answer, { whyWrong: item.whyWrong?.[r.choice] || '' });
    }
    case 'error': {
      if (!isIndex(r.segment, item.segments.length)) return skip();
      return done(r.segment === item.wrong, { chosen: item.segments[r.segment] });
    }
    case 'order': {
      if (!Array.isArray(r.words) || r.words.length === 0) return skip();
      const given = r.words.map((w) => (typeof w === 'string' ? w.trim() : ''));
      const same = (seq) => seq.length === given.length && seq.every((w, i) => w === given[i]);
      const correct = same(item.answer) || (item.alsoAccept || []).some(same);
      if (!correct && item.accept) { // built from a translation: any accepted wording counts
        const sentence = given.join(' ');
        if (matches(sentence, item.accept) || sameSentence(sentence, item)) return done(true);
        if (sameInOtherWords(sentence, item)) return { ...done(true), otherWords: nearest(sentence, item.accept).answer };
        return { ...done(false, { given }), ...(maybeRight(sentence, item) && { unsure: true }) };
      }
      return done(correct, { given });
    }
    case 'repair': {
      const typed = text(r.text);
      if (!isIndex(r.segment, item.segments.length) || !typed) return skip();
      const found = r.segment === item.wrong;
      const whole = item.segments.map((s, i) => (i === r.segment ? typed : s.trim())).join(' ');
      const right = item.segments.map((s, i) => (i === item.wrong ? item.fix : s.trim())).join(' ');
      if (matches(whole, [right]) || (found && matches(typed, [item.fix, right]))) return done(true);
      const unsure = found && maybeRight(whole, { accept: [right], prompt: item.prompt, concept: item.concept });
      return { ...done(false, { found, chosen: item.segments[r.segment] }), ...(unsure && { unsure: true }) };
    }
    case 'forms': {
      const typed = item.accept.map((_, i) => text(r.texts?.[i]));
      if (typed.every((s) => !s)) return skip();
      const ok = typed.map((s, i) => matches(s, item.accept[i]));
      return done(ok.every(Boolean), { ok, given: typed });
    }
    case 'free': {
      const own = text(r.text);
      if (!own) return skip();
      const errors = analyzeRules({ text: own, past: true }).errors
        .filter((e) => e.severity === 'error')
        .map((e) => ({ wrong: e.wrong, right: e.right, concept: e.concept, explain_bn: e.explain_bn || e.rule_bn }));
      return { ...done(false, { errors }), unsure: true };
    }
    default: {
      if (!TYPED.has(item.type)) throw new TypeError(`gradeItem: unknown item type "${item.type}"`);
      let answer = text(r.text);
      if (!answer && item.type === 'fill' && Array.isArray(item.options) && isIndex(r.choice, item.options.length)) {
        answer = item.options[r.choice];
      }
      if (!answer) return skip();
      // Same rule as the content validator: a punctuation item keeps commas, apostrophes and end marks.
      if (matches(answer, item.accept, { keepPunctuation: Boolean(item.strictPunctuation) })) return done(true);
      if (item.type === 'change' && sameSentence(answer, { accept: item.accept })) return done(true); // "he said (that) he was ill"
      const free = OPEN.has(item.type) && !item.strictPunctuation; // a whole sentence can be right in many ways
      if (free && sameSentence(answer, item)) return done(true);
      const near = nearest(answer, item.accept);
      if (free && sameInOtherWords(answer, item)) return { ...done(true), otherWords: near.answer };
      return { ...done(false, { nearest: near.answer, diff: near.diff }), ...(free && maybeRight(answer, item) && { unsure: true }) };
    }
  }
}

/** Fisher–Yates with an injectable rng; never returns the solved order when another order exists. */
function shuffled(list, rng) {
  const out = [...list];
  for (let attempt = 0; attempt < 5; attempt += 1) {
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    if (out.some((w, i) => w !== list[i])) return out;
  }
  return [...list].reverse();
}

/** A repeatable rng (mulberry32) for one item of one quiz: the same seed and item always give the same numbers. */
function seededRng(seed, itemId) {
  let a = crypto.createHash('sha256').update(`${seed}|${itemId}`).digest().readUInt32LE(0);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random order of 0…n-1. Unlike shuffled(), the original order is allowed: every position must be equally likely. */
function permutation(n, rng) {
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The item as one quiz shows it, so that the position of an answer never gives it away (B1-01). Returns a copy with
 * the same shape, to be used for showing AND grading; the seed travels in the signed quiz token.
 * - mcq: options (with answer and whyWrong) in a random order;  fill with options: options in a random order
 * - error: writers mostly put the mistake in the middle of three parts, so a correct part next to it (either side,
 *   at random) is split in two between words. The parts still read as the same sentence.
 */
function arrange(item, seed) {
  if (!seed || item.options?.includes('No error')) return item; // exam format: parts in order, "No error" last
  const rng = seededRng(seed, item.id);
  if (Array.isArray(item.options) && (item.type === 'mcq' || item.type === 'fill')) {
    const order = permutation(item.options.length, rng);
    const out = { ...item, options: order.map((i) => item.options[i]) };
    if (item.type === 'mcq') {
      out.answer = order.indexOf(item.answer);
      if (Array.isArray(item.whyWrong)) out.whyWrong = order.map((i) => item.whyWrong[i]);
    }
    return out;
  }
  if (item.type === 'error' && item.segments.length === 3) {
    const splittable = item.segments.map((s, i) => i).filter((i) => i !== item.wrong && words(item.segments[i].trim()).length >= 2);
    if (!splittable.length) return item;
    const at = splittable[Math.floor(rng() * splittable.length)];
    const w = words(item.segments[at].trim());
    const cut = Math.ceil(w.length / 2);
    const segments = [...item.segments.slice(0, at), w.slice(0, cut).join(' '), w.slice(cut).join(' '), ...item.segments.slice(at + 1)];
    return { ...item, segments, wrong: at < item.wrong ? item.wrong + 1 : item.wrong };
  }
  return item;
}

/**
 * An item as the browser may see it before answering: no answer, accepted list, fix, whyWrong or explanation.
 * Order items get shuffled tiles and build items shuffled words. Options come in the item's order: see arrange().
 */
function toPublic(item, { rng = Math.random } = {}) {
  if (pos.isPos(item)) return pos.toPublic(item);
  const pub = { id: item.id, type: item.type, difficulty: item.difficulty, concept: item.concept, prompt: item.prompt };
  if (item.type === 'mcq') pub.options = item.options;
  if (item.type === 'fill' && Array.isArray(item.options)) pub.options = item.options;
  if (item.type === 'error' || item.type === 'repair') pub.segments = item.segments;
  if (item.type === 'build' && Array.isArray(item.words)) pub.words = item.words.length > 1 ? shuffled(item.words, rng) : item.words;
  if (item.type === 'order') pub.tiles = shuffled([...item.answer, ...(item.extra || [])], rng);
  if (item.extra) pub.extra = item.extra.length;
  return pub;
}

/** What the student answered, as plain text for history and the mistake notebook (null when nothing was given). */
function answerText(item, response) {
  if (pos.isPos(item)) return pos.answerText(item, response);
  const r = response && typeof response === 'object' ? response : {};
  switch (item.type) {
    case 'mcq':
      return isIndex(r.choice, item.options.length) ? item.options[r.choice] : null;
    case 'error':
      return isIndex(r.segment, item.segments.length) ? item.segments[r.segment] : null;
    case 'repair':
      return isIndex(r.segment, item.segments.length) && text(r.text) ? `${item.segments[r.segment]} → ${text(r.text)}` : null;
    case 'forms':
      return Array.isArray(r.texts) && r.texts.some(text) ? item.accept.map((_, i) => text(r.texts[i]) || '–').join(', ') : null;
    case 'order':
      return Array.isArray(r.words) && r.words.length ? r.words.map(String).join(' ').slice(0, MAX_TEXT) : null;
    default: {
      const t = text(r.text);
      if (t) return t;
      return item.type === 'fill' && Array.isArray(item.options) && isIndex(r.choice, item.options.length) ? item.options[r.choice] : null;
    }
  }
}

/** The right answer as plain text. Error items: the wrong segment and its fix ("go → goes"). */
function rightText(item) {
  if (pos.isPos(item)) return pos.rightText(item);
  switch (item.type) {
    case 'mcq':
      return item.options[item.answer];
    case 'error':
    case 'repair':
      return `${item.segments[item.wrong]} → ${item.fix}`;
    case 'forms':
      return item.accept.map((f) => f.join(' / ')).join(', ');
    case 'order':
      return item.accept?.[0] || item.answer.join(' ');
    default:
      return item.accept[0];
  }
}

/** Answered by writing, without options to choose from: stronger evidence of memory than a choice. */
const isWritten = (item) => WRITTEN.has(item.type) && !(Array.isArray(item.options) && item.options.length);

module.exports = { gradeItem, isWritten, toPublic, arrange, wordDiff, answerText, rightText, MAX_TEXT };
