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
 * A missing, empty or malformed response counts as skipped (never as an error), so a half-filled quiz still grades.
 */

const { normalize, matches } = require('./normalize');

const TYPED = new Set(['fill', 'correct', 'translate', 'build']);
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
      return { ...base, words: item.answer };
    default:
      return { ...base, answer: item.accept[0], accept: item.accept };
  }
}

/**
 * Grade one item. Returns { itemId, concept, type, correct, skipped, reveal, feedback? }.
 * feedback: mcq → { whyWrong } for the chosen wrong option; typed items → { nearest, diff } when wrong;
 * error → { chosen } segment text; order → { given } words.
 */
function gradeItem(item, response) {
  if (!item || typeof item !== 'object') throw new TypeError('gradeItem: item is required');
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
      return done(correct, { given });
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
      const near = nearest(answer, item.accept);
      return done(false, { nearest: near.answer, diff: near.diff });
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

/**
 * An item as the browser may see it before answering: no answer, accepted list, fix, whyWrong or explanation.
 * Order items get shuffled tiles.
 */
function toPublic(item, { rng = Math.random } = {}) {
  const pub = { id: item.id, type: item.type, difficulty: item.difficulty, concept: item.concept, prompt: item.prompt };
  if (item.type === 'mcq') pub.options = item.options;
  if (item.type === 'fill' && Array.isArray(item.options)) pub.options = item.options;
  if (item.type === 'error') pub.segments = item.segments;
  if (item.type === 'build' && Array.isArray(item.words)) pub.words = item.words;
  if (item.type === 'order') pub.tiles = shuffled(item.answer, rng);
  return pub;
}

/** What the student answered, as plain text for history and the mistake notebook (null when nothing was given). */
function answerText(item, response) {
  const r = response && typeof response === 'object' ? response : {};
  switch (item.type) {
    case 'mcq':
      return isIndex(r.choice, item.options.length) ? item.options[r.choice] : null;
    case 'error':
      return isIndex(r.segment, item.segments.length) ? item.segments[r.segment] : null;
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
  switch (item.type) {
    case 'mcq':
      return item.options[item.answer];
    case 'error':
      return `${item.segments[item.wrong]} → ${item.fix}`;
    case 'order':
      return item.answer.join(' ');
    default:
      return item.accept[0];
  }
}

module.exports = { gradeItem, toPublic, wordDiff, answerText, rightText, MAX_TEXT };
