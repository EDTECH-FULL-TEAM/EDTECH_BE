'use strict';

/**
 * Reasoning: Alphabet Test. Every answer is re-derived from the question text
 * with solvers written here (not the generator's), then checked to be the one
 * and only matching option.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_alphabet_test');
const patternsDoc = require('../db/patterns/reasoning/alphabet_test');

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const P = (c) => ABC.indexOf(c) + 1;
const BN = /[ঀ-৿]/;
const keyed = (q) => q.options.find((o) => o.oid === q.correct_option_id).text.en;

function arrangementFor(stem) {
  const az = [...ABC];
  if (/written in reverse order \(Z to A\)/.test(stem)) return az.reverse();
  if (/every second letter .* removed, starting with B/.test(stem)) return az.filter((c) => P(c) % 2 === 1);
  if (/first half .* \(A to M\) is written in reverse/.test(stem)) return [...az.slice(0, 13).reverse(), ...az.slice(13)];
  if (/second half .* \(N to Z\) is written in reverse/.test(stem)) return [...az.slice(0, 13), ...az.slice(13).reverse()];
  return az;
}
/** Walk along the line one element at a time (deliberately not a formula). */
function walk(line, k, from, m, dir) {
  let i = from === 'left' ? 0 : line.length - 1;
  for (let c = 1; c < k; c++) i += from === 'left' ? 1 : -1;
  for (let c = 0; c < m; c++) i += dir === 'right' ? 1 : -1;
  assert.ok(i >= 0 && i < line.length, 'inside the line');
  return line[i];
}
const kind = (c) => (/[AEIOU]/.test(c) ? 'vowel' : /[A-Z]/.test(c) ? 'consonant' : /\d/.test(c) ? 'number' : 'symbol');
const is = (c, k) => c !== undefined && (k === 'letter' ? /[A-Z]/.test(c) : kind(c) === k);
const SINGULAR = { consonants: 'consonant', vowels: 'vowel', letters: 'letter', numbers: 'number', symbols: 'symbol' };

/** Solve a question from its English stem (and options where the question is "which option"). */
function solve(q) {
  const s = q.stem.en;
  const opts = q.options.map((o) => o.text.en);
  let m;
  switch (q.pattern) {
    case 'letter_position':
      if ((m = /position of the letter ([A-Z]) in the English alphabet/.exec(s))) return String(P(m[1]));
      if ((m = /Which is the (\d+)\w\w letter of the English alphabet from the left/.exec(s))) return ABC[Number(m[1]) - 1];
      if ((m = /numbered from the end .* what number will ([A-Z]) get/.exec(s))) return String([...ABC].reverse().indexOf(m[1]) + 1);
      if ((m = /Which is the (\d+)\w\w letter from the right end/.exec(s))) return [...ABC].reverse()[Number(m[1]) - 1];
      break;
    case 'opposite_letter': {
      const oppositeOf = (c) => [...ABC].reverse()[P(c) - 1];
      if ((m = /opposite letter of ([A-Z])\?/.exec(s))) return oppositeOf(m[1]);
      const isOpp = (o) => { const [a, b] = o.split(' – '); return oppositeOf(a) === b; };
      const fits = opts.filter((o) => (/NOT a pair/.test(s) ? !isOpp(o) : isOpp(o)));
      assert.equal(fits.length, 1, `exactly one pair fits: ${s} ${opts}`);
      return fits[0];
    }
    case 'letters_between': {
      if ((m = /midway between ([A-Z]) and ([A-Z])/.exec(s))) {
        const left = ABC.slice(ABC.indexOf(m[1]) + 1, ABC.indexOf(m[2])); // the letters strictly between
        assert.equal(left.length % 2, 1);
        return left[(left.length - 1) / 2];
      }
      if ((m = /between the (\d+)\w\w letter from the left and the (\d+)\w\w letter from the right/.exec(s))) {
        const a = walk([...ABC], Number(m[1]), 'left', 0, 'right');
        const b = walk([...ABC], Number(m[2]), 'right', 0, 'right');
        return String(ABC.slice(ABC.indexOf(a) + 1, ABC.indexOf(b)).length);
      }
      if ((m = /How many letters are there between ([A-Z]) and ([A-Z]) in the English alphabet/.exec(s))) {
        const [x, y] = [ABC.indexOf(m[1]), ABC.indexOf(m[2])].sort((p, q) => p - q);
        return String(ABC.slice(x + 1, y).length);
      }
      break;
    }
    case 'nth_from_end': {
      m = /the (\d+)\w\w to the (left|right) of the (\d+)\w\w letter from the (left|right) end/.exec(s);
      return walk(arrangementFor(s), Number(m[3]), m[4], Number(m[1]), m[2]);
    }
    case 'dictionary_order': {
      const words = [...s.matchAll(/^\d+\. ([A-Z]+)$/gm)].map((x) => x[1]);
      const sorted = [...words].sort();
      if ((m = /which word will come (last|(\d+)\w\w)\?/.exec(s))) return m[1] === 'last' ? sorted.at(-1) : sorted[Number(m[2]) - 1];
      return sorted.map((w) => words.indexOf(w) + 1).join(', ');
    }
    case 'word_formation': {
      const src = /letters of the word ([A-Z]+)\?/.exec(s)[1];
      const formable = (w) => { const pool = [...src]; for (const c of w) { const i = pool.indexOf(c); if (i < 0) return false; pool.splice(i, 1); } return true; };
      const fits = opts.filter((o) => (/CANNOT/.test(s) ? !formable(o) : formable(o)));
      assert.equal(fits.length, 1, `exactly one word fits: ${s} ${opts}`);
      return fits[0];
    }
    case 'letter_pairs': {
      const w = /in the word ([A-Z]+),/.exec(s)[1];
      let n = 0;
      for (let i = 0; i < w.length; i++) for (let j = i + 1; j < w.length; j++) if (Math.abs(P(w[i]) - P(w[j])) - 1 === j - i - 1) n++;
      return String(n);
    }
    case 'sequence_counting': {
      const line = s.split('\n\n')[1].split(' ');
      if ((m = /How many (\w+) are there in the arrangement, each of which is (.*)\?/.exec(s))) {
        const what = SINGULAR[m[1]];
        const before = /preceded by a (\w+)/.exec(m[2])?.[1];
        const after = /followed by a (\w+)/.exec(m[2])?.[1];
        return String(line.filter((c, i) => is(c, what) && (!before || is(line[i - 1], before)) && (!after || is(line[i + 1], after))).length);
      }
      if ((m = /the (\d+)\w\w to the (left|right) of the (\d+)\w\w element from the (left|right) end/.exec(s))) return walk(line, Number(m[3]), m[4], Number(m[1]), m[2]);
      if ((m = /all the symbols are removed .* the (\d+)\w\w from the (left|right) end/.exec(s))) return walk(line.filter((c) => kind(c) !== 'symbol'), Number(m[1]), m[2], 0, 'right');
      break;
    }
    default:
  }
  throw new Error(`no solver for: ${q.pattern} / ${s}`);
}

function draw() {
  seed(2026);
  const out = [];
  for (const g of gen.topics[0].gens) {
    for (let i = 0; i < 60; i++) {
      const q = g();
      if (q) out.push(q);
    }
  }
  return out;
}
const QS = draw();

test('enough questions from every type', () => {
  assert.ok(QS.length >= 400, `got ${QS.length}`);
  assert.equal(new Set(QS.map((q) => q.pattern)).size, 8);
});

test('every keyed answer is re-derived from the question text and is the only matching option', () => {
  for (const q of QS) {
    const want = solve(q);
    assert.equal(keyed(q), want, `${q.stem.en}\noptions: ${q.options.map((o) => o.text.en)}`);
    assert.equal(q.options.filter((o) => o.text.en === want).length, 1);
  }
});

test('the solvers agree with hand-checked textbook answers', () => {
  const ask = (pattern, en, options = []) => solve({ pattern, stem: { en }, options: options.map((x) => ({ text: { en: x } })) });
  assert.equal(ask('nth_from_end', 'Which letter is the 7th to the right of the 15th letter from the left end of the English alphabet?'), 'V');
  assert.equal(ask('nth_from_end', 'Which letter is the 5th to the left of the 10th letter from the right end of the English alphabet?'), 'L');
  assert.equal(ask('letters_between', 'How many letters are there between G and P in the English alphabet?'), '8');
  assert.equal(ask('letters_between', 'Which letter is exactly midway between D and R in the English alphabet?'), 'K');
  assert.equal(ask('letter_position', 'If the English alphabet is numbered from the end (Z = 1, Y = 2, ...), what number will R get?'), '9');
  assert.equal(ask('letter_pairs', 'How many pairs of letters are there in the word FORMULATE, each of which ...'), '1'); // only O-M
  assert.equal(ask('word_formation', 'Which of the following words can be formed using the letters of the word EXAMINATION?', ['NATION', 'MOTION', 'TRAIN', 'TAXES']), 'NATION');
});

test('4 options with distinct English and Bengali text; clean languages', () => {
  for (const q of QS) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, 4, q.stem.en);
    assert.equal(new Set(q.options.map((o) => o.text.bn)).size, 4, q.stem.en);
    assert.ok(BN.test(q.stem.bn), q.stem.bn);
    assert.ok(!BN.test(q.stem.en), q.stem.en);
    for (const st of q.solution.steps) {
      assert.ok(!BN.test(st.en), st.en);
      assert.ok(BN.test(st.bn), st.bn);
    }
    for (const tr of q.solution.traps) assert.ok(!BN.test(tr.note.en) && BN.test(tr.note.bn));
    assert.ok(q.solution.steps.length >= 2 && q.solution.steps.length <= 6);
    assert.ok(!/\$|\*/.test(q.stem.en), 'no Markdown/KaTeX control characters in stems');
  }
});

test('pattern keys exist in the pattern guide, and every difficulty band 1-5 is present', () => {
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  for (const q of QS) assert.ok(keys.has(q.pattern), q.pattern);
  for (const k of keys) assert.ok(QS.some((q) => q.pattern === k), `pattern ${k} has generated questions`);
  const bands = new Set(QS.map((q) => q.difficulty));
  for (const d of [1, 2, 3, 4, 5]) assert.ok(bands.has(d), `difficulty ${d}`);
  for (const q of QS) assert.ok(Number.isInteger(q.difficulty) && q.expected_time_sec > 0);
});
