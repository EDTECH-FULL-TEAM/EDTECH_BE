'use strict';

/**
 * Reasoning — Classification (odd one out). Every answer key is re-derived from the
 * question's own items with properties coded here, independently of the generator:
 * the keyed item must be singled out by a rule, and NO other item may be singled out
 * by any simple property a student could notice. Needs no database.
 */

const test = require('node:test');
const assert = require('node:assert/strict');

const common = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_classification');
const patterns = require('../db/patterns/reasoning/classification');

const BN_SCRIPT = /[ঀ-৿]/;
const BN_DIGIT = /[০-৯]/;
const keyed = (q) => q.options.find((o) => o.oid === q.correct_option_id);

// ── independent property checks ──
const prime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const square = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n; };
const cube = (n) => { const r = Math.round(Math.cbrt(n)); return r * r * r === n; };
const digs = (n) => String(n).split('').map(Number);
const P = (c) => c.charCodeAt(0) - 64;
const vowel = (c) => 'AEIOU'.includes(c);

const NUM_BASE = {
  even: (n) => n % 2 === 0, prime, square, cube,
  m3: (n) => n % 3 === 0, m4: (n) => n % 4 === 0, m5: (n) => n % 5 === 0, m7: (n) => n % 7 === 0,
  m9: (n) => n % 9 === 0, m10: (n) => n % 10 === 0, m11: (n) => n % 11 === 0,
  digitSum: (n) => digs(n).reduce((a, b) => a + b, 0),
  digitCount: (n) => String(n).length,
  palindrome: (n) => String(n) === String(n).split('').reverse().join(''),
};
const NUM_RULES = {
  ...NUM_BASE,
  m6: (n) => n % 6 === 0, m8: (n) => n % 8 === 0, m12: (n) => n % 12 === 0, m13: (n) => n % 13 === 0,
  middleSum: (n) => { const d = digs(n); return d.length === 3 && d[1] === d[0] + d[2]; },
};
const PAIR_RELS = {
  sq: (a) => a * a, cu: (a) => a ** 3, sqP1: (a) => a * a + 1, sqM1: (a) => a * a - 1, cuP1: (a) => a ** 3 + 1, cuM1: (a) => a ** 3 - 1,
  nNext: (a) => a * (a + 1), cuPn: (a) => a ** 3 + a, cuMn: (a) => a ** 3 - a, twoSq: (a) => 2 * a * a,
};
const PAIR_PROPS = {
  ...Object.fromEntries(Object.entries(PAIR_RELS).map(([k, f]) => [k, ([a, b]) => b === f(a)])),
  ratio: ([a, b]) => b / a, divisible: ([a, b]) => b % a === 0, diff: ([a, b]) => b - a, sum: ([a, b]) => a + b,
};
const gaps = (w) => w.split('').slice(1).map((c, i) => P(c) - P(w[i])).join(',');
const vowels = (w) => w.split('').filter(vowel).length;
const GROUP_PROPS = {
  gaps, vowels, hasVowel: (w) => vowels(w) > 0, startVowel: (w) => vowel(w[0]),
  posSum: (w) => w.split('').reduce((s, c) => s + P(c), 0), length: (w) => w.length,
};
const LETTER_PROPS = {
  vowel, evenPos: (c) => P(c) % 2 === 0, m3: (c) => P(c) % 3 === 0, m5: (c) => P(c) % 5 === 0, sq: (c) => square(P(c)),
};
const LETTER_PAIR_PROPS = { sum: (w) => P(w[0]) + P(w[1]), gap: (w) => P(w[1]) - P(w[0]), vowels, startVowel: (w) => vowel(w[0]) };

/** Indices singled out (other three equal, this one different) by each property. */
function singled(items, props) {
  const out = new Map();
  for (const [name, f] of Object.entries(props)) {
    const v = items.map((x) => String(f(x)));
    v.forEach((val, i) => {
      const rest = v.filter((_, j) => j !== i);
      if (rest.every((x) => x === rest[0]) && val !== rest[0]) out.set(i, [...(out.get(i) || []), name]);
    });
  }
  return out;
}
/** The keyed item is singled out by a rule, and nothing else by any base property. */
function assertSoleOdd(q, items, base, rules = base) {
  const k = q.options.indexOf(keyed(q));
  assert.ok(singled(items, rules).has(k), `keyed item not singled out by any rule:\n${q.stem.en}\nkey: ${keyed(q).text.en}`);
  const others = [...singled(items, base).keys()].filter((i) => i !== k);
  assert.deepEqual(others, [], `another item could also be the odd one:\n${q.stem.en}\nkey: ${keyed(q).text.en}, also: ${others.map((i) => q.options[i].text.en)}`);
}

// ── fact banks: each word / left-hand item has one category / one partner ──
const { WORD_DOMAINS, PAIR_BANKS } = gen._internal;
const CATEGORY = new Map();
for (const d of WORD_DOMAINS) for (const c of d.cats) for (const w of c.words) {
  assert.ok(!CATEGORY.has(w.en), `word listed twice in the bank: ${w.en}`);
  CATEGORY.set(w.en, `${d.key}/${c.key}`);
}

function draw(n) {
  common.seed(20261209);
  const fns = [gen.oddNumberProperty, gen.digitRuleOdd, gen.numberPairOdd, gen.letterGapOdd, gen.letterPositionOdd, gen.wordCategoryOdd, gen.wordPairOdd];
  const out = [];
  for (let i = 0; out.length < n && i < n * 5; i++) {
    const q = fns[i % fns.length]();
    if (q) out.push(q);
  }
  return out;
}
const QS = draw(420);

test('classification: at least 200 questions are generated, from every pattern', () => {
  assert.ok(QS.length >= 200, `only ${QS.length} questions`);
  const keys = new Set(patterns.patterns.map((p) => p.key));
  const used = new Set(QS.map((q) => q.pattern));
  for (const k of keys) assert.ok(used.has(k), `no question for pattern ${k}`);
  for (const q of QS) {
    assert.ok(keys.has(q.pattern), `pattern ${q.pattern} is not in db/patterns/reasoning/classification.js`);
    assert.equal(q.topic, 'classification');
    assert.equal(q.subtopic, q.pattern);
  }
});

test('classification: easy (1-2), medium (3) and hard (4-5) questions all exist', () => {
  const ds = new Set(QS.map((q) => q.difficulty));
  for (const d of ds) assert.ok([1, 2, 3, 4, 5].includes(d));
  assert.ok(ds.has(1) || ds.has(2), 'no easy questions');
  assert.ok(ds.has(3), 'no medium questions');
  assert.ok(ds.has(4) || ds.has(5), 'no hard questions');
  for (const d of [1, 2, 3, 4, 5]) assert.ok(ds.has(d), `no question at difficulty ${d}`);
});

test('classification: 4 distinct options, stem lists them, clean bilingual text', () => {
  for (const q of QS) {
    assert.equal(q.options.length, 4, q.stem.en);
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, 4, q.stem.en);
    assert.equal(new Set(q.options.map((o) => o.text.bn)).size, 4, q.stem.bn);
    assert.ok(keyed(q), 'keyed option exists');
    for (const o of q.options) {
      assert.ok(q.stem.en.includes(o.text.en), `stem does not list option ${o.text.en}`);
      assert.ok(q.stem.bn.includes(o.text.bn), `Bengali stem does not list option ${o.text.bn}`);
    }
    const en = [q.stem.en, ...q.solution.steps.map((s) => s.en), q.solution.shortcut?.en ?? '', ...q.options.map((o) => o.text.en), ...q.solution.traps.map((t) => t.note.en)];
    const bn = [q.stem.bn, ...q.solution.steps.map((s) => s.bn), q.solution.shortcut?.bn ?? '', ...q.solution.traps.map((t) => t.note.bn)];
    for (const s of en) assert.ok(!BN_SCRIPT.test(s), `Bengali script in English text: ${s}`);
    for (const s of bn) assert.ok(!BN_DIGIT.test(s), `Bengali digits (use 0-9): ${s}`);
    assert.ok(BN_SCRIPT.test(q.stem.bn));
    for (const s of q.solution.steps) assert.ok(BN_SCRIPT.test(s.bn), `untranslated step: ${s.bn}`);
    assert.ok(q.solution.steps.length >= 2 && q.solution.steps.length <= 4);
    assert.ok(q.expected_time_sec >= 20 && q.expected_time_sec <= 120);
  }
});

test('classification numbers: the key is the only item a simple property can single out', () => {
  const qs = QS.filter((q) => q.pattern === 'odd_number_property' || q.pattern === 'digit_rule_odd');
  assert.ok(qs.length >= 40);
  for (const q of qs) assertSoleOdd(q, q.options.map((o) => Number(o.text.en)), NUM_BASE, NUM_RULES);
});

test('classification number pairs: exactly one pair breaks the shared rule', () => {
  const qs = QS.filter((q) => q.pattern === 'number_pair_odd');
  assert.ok(qs.length >= 30);
  for (const q of qs) {
    const items = q.options.map((o) => o.text.en.match(/^\((\d+), (\d+)\)$/).slice(1).map(Number));
    assertSoleOdd(q, items, PAIR_PROPS);
    // and the three others really follow one rule (a relation or a constant ratio)
    const rest = items.filter((_, i) => q.options[i] !== keyed(q));
    const rule = Object.values(PAIR_RELS).some((f) => rest.every(([a, b]) => b === f(a))) || rest.every(([a, b]) => b / a === rest[0][1] / rest[0][0]);
    assert.ok(rule, q.stem.en);
  }
});

test('classification letters: gaps, positions and opposite pairs re-checked', () => {
  const groups = QS.filter((q) => q.pattern === 'letter_gap_odd');
  const singles = QS.filter((q) => q.pattern === 'letter_position_odd');
  assert.ok(groups.length >= 30 && singles.length >= 30);
  for (const q of groups) {
    const items = q.options.map((o) => o.text.en);
    assertSoleOdd(q, items, GROUP_PROPS);
    assert.ok(singled(items, { gaps }).has(q.options.indexOf(keyed(q))), 'the key differs in its gaps');
  }
  for (const q of singles) {
    const items = q.options.map((o) => o.text.en);
    if (items[0].length === 2) {
      assertSoleOdd(q, items, LETTER_PAIR_PROPS);
      items.forEach((w, i) => assert.equal(P(w[0]) + P(w[1]) === 27, q.options[i] !== keyed(q), `${w} in ${q.stem.en}`));
    } else {
      assertSoleOdd(q, items, LETTER_PROPS);
    }
  }
});

test('classification words: category from the fact bank; exactly one word differs', () => {
  const qs = QS.filter((q) => q.pattern === 'word_category_odd');
  assert.ok(qs.length >= 30);
  for (const q of qs) {
    const cats = q.options.map((o) => CATEGORY.get(o.text.en));
    assert.ok(cats.every(Boolean), `word missing from bank: ${q.stem.en}`);
    const k = q.options.indexOf(keyed(q));
    const rest = cats.filter((_, i) => i !== k);
    assert.ok(rest.every((c) => c === rest[0]), `the other three are not one category: ${q.stem.en}`);
    assert.notEqual(cats[k], rest[0], q.stem.en);
    assert.equal(cats[k].split('/')[0], rest[0].split('/')[0], 'odd word comes from the same domain');
  }
});

test('classification word pairs: exactly one pair is not a true fact, and it is the key', () => {
  const qs = QS.filter((q) => q.pattern === 'word_pair_odd');
  assert.ok(qs.length >= 30);
  const truth = new Set(PAIR_BANKS.flatMap((b) => b.pairs.map((p) => `${p.a.en} – ${p.b.en}`)));
  for (const b of PAIR_BANKS) assert.equal(new Set(b.pairs.map((p) => p.a.en)).size, b.pairs.length, `${b.key}: a left-hand item appears twice`);
  for (const q of qs) {
    const wrong = q.options.filter((o) => !truth.has(o.text.en));
    assert.equal(wrong.length, 1, q.stem.en);
    assert.equal(wrong[0], keyed(q), q.stem.en);
  }
});

test('classification patterns file: every worked example and tryIt passes the same check', () => {
  const lists = {
    odd_number_property: [['17, 23, 35, 29', 35], ['169, 289, 529, 194', 194]],
    digit_rule_odd: [['833, 419, 167, 273', 273], ['561, 462, 374, 875', 875]],
  };
  for (const p of patterns.patterns) {
    if (p.tryIt) assert.ok(p.tryIt.options[p.tryIt.correct], p.key);
    for (const [txt, ans] of lists[p.key] || []) {
      const items = txt.split(', ').map(Number);
      const k = items.indexOf(ans);
      assert.ok(singled(items, NUM_RULES).has(k), txt);
      assert.deepEqual([...singled(items, NUM_BASE).keys()].filter((i) => i !== k), [], txt);
      assert.ok(JSON.stringify(p).includes(txt), `${p.key} no longer uses ${txt}`);
    }
  }
});
