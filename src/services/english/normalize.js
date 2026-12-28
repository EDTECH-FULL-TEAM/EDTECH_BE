'use strict';

/**
 * Typed-answer normalisation for the English Book (roadmap §6). Used by the content validator (an item's wrong
 * sentence must not already count as correct) and by grading (Phase 3).
 *
 * Forgiven: case, extra spaces, curly quotes, final punctuation, commas (unless the item is about punctuation),
 * contractions in either direction (don't = do not). Never forgiven: a different word, a missing word, word order.
 *
 * Ambiguous contractions ('s = is/has, 'd = would/had) produce more than one reading, so `variants()` returns a set
 * and two answers match when their sets share a reading.
 */

const FIXED = [
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\bain't\b/g, 'is not'],
  [/\b(do|does|did|is|are|was|were|have|has|had|could|should|would|must|need|might)n't\b/g, '$1 not'],
  [/\bi'm\b/g, 'i am'],
  [/\b(you|we|they|who|what)'re\b/g, '$1 are'],
  [/\b(i|you|we|they|who|what)'ve\b/g, '$1 have'],
  [/\b(i|you|he|she|it|we|they|who|what|that|there)'ll\b/g, '$1 will'],
  [/\blet's\b/g, 'let us'],
];
/** Contractions with two readings: the first is tried, then the second. */
const AMBIGUOUS = [
  { re: /\b(he|she|it|that|there|what|who|where|here|how)'s\b/g, readings: ['$1 is', '$1 has'] },
  { re: /\b(i|you|he|she|it|we|they|who|that|there)'d\b/g, readings: ['$1 would', '$1 had'] },
];

/** The common part: everything except the ambiguous contractions. */
function base(text, { keepPunctuation = false } = {}) {
  let s = String(text ?? '')
    .normalize('NFC')
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/ /g, ' ')
    .toLowerCase()
    .trim();
  for (const [re, to] of FIXED) s = s.replace(re, to);
  if (keepPunctuation) {
    s = s.replace(/\s+([,.!?;:])/g, '$1');
  } else {
    s = s
      .replace(/[.!?;:।]+(?=["']*(?:\s|$))/g, '') // sentence punctuation (including the Bengali dari, pasted by mistake), also inside a closing quote
      .replace(/,/g, ' ')
      .replace(/(^|\s)["']+|["']+(?=\s|$)/g, '$1'); // quotes around words; apostrophes inside words stay
  }
  return s.replace(/\s+/g, ' ').trim();
}

/** Every reading of a text (1 normally; 2+ when it has an ambiguous contraction such as he's). */
function variants(text, opts) {
  let out = [base(text, opts)];
  for (const { re, readings } of AMBIGUOUS) {
    out = out.flatMap((s) => {
      re.lastIndex = 0;
      if (!re.test(s)) return [s];
      return readings.map((r) => s.replace(re, r));
    });
  }
  return new Set(out);
}

/** True when `given` matches any accepted answer. */
function matches(given, accepted, opts) {
  const g = variants(given, opts);
  return accepted.some((a) => [...variants(a, opts)].some((v) => g.has(v)));
}

module.exports = { normalize: base, variants, matches };
