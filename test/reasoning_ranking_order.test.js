'use strict';

/**
 * Reasoning: Ranking & Order. Every answer is re-derived from the English question
 * text with solvers written here (not the generator's): rows are rebuilt as real
 * arrays for every possible length, comparison clues are checked against every
 * possible order. The keyed option must be the one and only matching option.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_ranking_order');
const patternsDoc = require('../db/patterns/reasoning/ranking_order');

const BN = /[ঀ-৿]/;
const keyed = (q) => q.options.find((o) => o.oid === q.correct_option_id).text.en;
const ord = (n) => { const s = n % 100; return s >= 11 && s <= 13 ? `${n}th` : `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'}`; };
const LEFTISH = new Set(['left end', 'front', 'top']);

/** A real row of length n with people placed at 1-based positions counted from `side`. */
function placeRow(n, placements) {
  const row = Array(n).fill('.');
  for (const [who, k, side] of placements) {
    if (k < 1 || k > n) return null;
    const i = LEFTISH.has(side) ? k - 1 : n - k;
    if (row[i] !== '.' && row[i] !== who) return null;
    if (row.includes(who) && row.indexOf(who) !== i) return null;
    row[i] = who;
  }
  return row;
}
const fromSide = (row, who, side) => (LEFTISH.has(side) ? row.indexOf(who) + 1 : row.length - row.indexOf(who));
/** Every row length (1..300) for which the placements (and `extra`) hold. */
function allRows(placements, extra = () => true) {
  const out = [];
  for (let n = 1; n <= 300; n++) {
    const row = placeRow(n, placements);
    if (row && extra(row)) out.push(row);
  }
  return out;
}
function only(values, what) {
  const set = [...new Set(values)];
  assert.equal(set.length, 1, `${what}: expected one answer, got ${set}`);
  return set[0];
}

function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  return arr.flatMap((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map((r) => [x, ...r]));
}

/** Comparison: parse the clues into checks on an order (top first) and the asked function. */
function solveComparison(s) {
  const people = /(?:friends|cousins|students|boxes) ((?:[A-Z], )+[A-Z] and [A-Z]) /.exec(s)[1].replace(' and ', ', ').split(', ');
  const sentences = s.split(/(?<=[.?])\s+/).slice(1);
  const question = sentences.pop();
  const checks = [];
  const up = (o, x) => o.indexOf(x);
  for (const line of sentences) {
    let m;
    if ((m = /^([A-Z]) (?:is|scored) (?:taller|older|heavier|more marks) than ([A-Z]) but (?:shorter|younger|lighter|fewer) than ([A-Z])\.$/.exec(line))) {
      const [, a, lo, hi] = m;
      checks.push((o) => up(o, hi) < up(o, a) && up(o, a) < up(o, lo));
    } else if ((m = /^([A-Z]) (?:is|scored) (?:taller|older|heavier|more marks) than ([A-Z])\.$/.exec(line))) {
      const [, a, b] = m;
      checks.push((o) => up(o, a) < up(o, b));
    } else if ((m = /^([A-Z]) (?:is|scored) (?:shorter|younger|lighter|fewer marks) than ([A-Z])\.$/.exec(line))) {
      const [, a, b] = m;
      checks.push((o) => up(o, a) > up(o, b));
    } else if ((m = /^([A-Z]) (?:is the (?:tallest|oldest|heaviest)|scored the highest marks)\.$/.exec(line))) {
      const a = m[1];
      checks.push((o) => o[0] === a);
    } else if ((m = /^([A-Z]) (?:is the (?:shortest|youngest|lightest)|scored the lowest marks)\.$/.exec(line))) {
      const a = m[1];
      checks.push((o) => o.at(-1) === a);
    } else {
      throw new Error(`unparsed clue: ${line}`);
    }
  }
  const fits = permutations(people).filter((o) => checks.every((c) => c(o)));
  assert.ok(fits.length >= 1, 'clues are consistent');
  const K = { second: 2, third: 3 };
  let m;
  let ask;
  if ((m = /^How many .* than ([A-Z])\?$/.exec(question))) ask = (o) => String(o.indexOf(m[1]));
  else if (/middle/.test(question)) ask = (o) => o[(o.length - 1) / 2];
  else if ((m = /(second|third) (tallest|oldest|heaviest|highest)/.exec(question))) ask = (o) => o[K[m[1]] - 1];
  else if ((m = /(second|third) (shortest|youngest|lightest|lowest)/.exec(question))) ask = (o) => o[o.length - K[m[1]]];
  else if (/tallest|oldest|heaviest|highest/.test(question)) ask = (o) => o[0];
  else if (/shortest|youngest|lightest|lowest/.test(question)) ask = (o) => o.at(-1);
  else throw new Error(`unparsed question: ${question}`);
  return only(fits.map(ask), s);
}

const END = '(left end|right end|front|back|top|bottom)';
const num = (x) => Number(x);

function solve(q) {
  const s = q.stem.en;
  let m;
  switch (q.pattern) {
    case 'row_position':
    case 'class_rank': {
      if ((m = new RegExp(`of (\\d+) [a-z ]+?(?: at a ticket counter)?, (\\w+) (?:is|ranks) (\\d+)\\w\\w from the ${END}\\. If \\2 moves (\\d+) places towards the right, what will be \\2's position from the ${END}\\?`).exec(s))) {
          const [, n, , k, side, mv, ask] = m;
          const row = placeRow(num(n), [['P', num(k), side]]);
          const i = row.indexOf('P') + num(mv);
          const moved = Array(row.length).fill('.'); moved[i] = 'P';
          return ord(fromSide(moved, 'P', ask));
      }
      if ((m = new RegExp(`of (\\d+) [a-z ]+?(?: at a ticket counter)?, (\\w+) (?:is|ranks) (\\d+)\\w\\w from the ${END}\\. What is \\2's (?:position|rank) from the ${END}\\?`).exec(s))) {
        const [, n, , k, side, ask] = m;
        return ord(only(allRows([['P', num(k), side]], (r) => r.length === num(n)).map((r) => fromSide(r, 'P', ask)), s));
      }
      if ((m = /(\w+) is (\d+)\w\w from either end\./.exec(s))) {
        return String(only(allRows([['P', num(m[2]), 'left end'], ['P', num(m[2]), 'right end']]).map((r) => r.length), s));
      }
      if ((m = new RegExp(`(\\w+) (?:is|ranks) (\\d+)\\w\\w from the ${END} and (\\d+)\\w\\w from the ${END}( among the students who passed)?\\.`).exec(s))) {
        const passed = only(allRows([['P', num(m[2]), m[3]], ['P', num(m[4]), m[5]]]).map((r) => r.length), s);
        if (!m[6]) return String(passed);
        const f = num(/(\d+) students failed/.exec(s)[1]);
        const a = num(/(\d+) students? (?:was|were) absent/.exec(s)[1]);
        return String(passed + f + a);
      }
      break;
    }
    case 'persons_between': {
      m = /(?:of (\d+) \w+|of \w+), (\w+) is (\d+)\w\w from the left end and (\w+) is (\d+)\w\w from the right end\./.exec(s);
      const [, n, , L, , R] = m;
      const placements = [['A', num(L), 'left end'], ['B', num(R), 'right end']];
      const gap = (r) => Math.abs(r.indexOf('A') - r.indexOf('B')) - 1;
      if (n) return String(only(allRows(placements, (r) => r.length === num(n)).map(gap), s));
      const mm = /\w+ is to the (left|right) of \w+, and there (?:is|are) (\d+) persons? between them/.exec(s);
      const rows = allRows(placements, (r) => gap(r) === num(mm[2]) && (mm[1] === 'left' ? r.indexOf('A') < r.indexOf('B') : r.indexOf('A') > r.indexOf('B')));
      return String(only(rows.map((r) => r.length), s));
    }
    case 'swap_positions': {
      m = /(\w+) is (\d+)\w\w from the left end and (\w+) is (\d+)\w\w from the right end\. They interchange their positions, and now \1 is (\d+)\w\w from the left end\. (.*)$/.exec(s);
      const [, , La, B, Rb, X, ask] = m;
      const rows = allRows([['A', num(La), 'left end'], ['B', num(Rb), 'right end']], (r) => {
        const after = r.slice();
        [after[r.indexOf('A')], after[r.indexOf('B')]] = ['B', 'A'];
        return after.indexOf('A') + 1 === num(X);
      });
      const swapped = (r) => { const a = r.slice(); [a[r.indexOf('A')], a[r.indexOf('B')]] = ['B', 'A']; return a; };
      if (/How many \w+ are there in the row/.test(ask)) return String(only(rows.map((r) => r.length), s));
      if (new RegExp(`${B}'s new position from the right end`).test(ask)) return ord(only(rows.map((r) => fromSide(swapped(r), 'B', 'right end')), s));
      if (/between/.test(ask)) return String(only(rows.map((r) => Math.abs(r.indexOf('A') - r.indexOf('B')) - 1), s));
      break;
    }
    case 'comparison_ranking':
      return solveComparison(s);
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
  // every framing of every type, so rare framings are always covered
  for (const [name, list] of Object.entries(gen.FRAMINGS)) {
    for (const f of new Set(list)) {
      for (let i = 0; i < 6; i++) {
        let q = null;
        for (let t = 0; t < 60 && !q; t++) q = gen.GENERATORS[name](f);
        assert.ok(q, `${name}/${f} produces questions`);
        out.push(q);
      }
    }
  }
  return out;
}
const QS = draw();

test('enough questions from every type', () => {
  assert.ok(QS.length >= 300, `got ${QS.length}`);
  assert.equal(new Set(QS.map((q) => q.pattern)).size, 5);
});

test('every keyed answer is re-derived from the question text and is the only matching option', () => {
  for (const q of QS) {
    const want = solve(q);
    assert.equal(keyed(q), want, `${q.stem.en}\noptions: ${q.options.map((o) => o.text.en)}`);
    assert.equal(q.options.filter((o) => o.text.en === want).length, 1);
  }
});

test('the solvers agree with hand-checked textbook answers', () => {
  const ask = (pattern, en) => solve({ pattern, stem: { en } });
  assert.equal(ask('row_position', 'In a row of 40 students, Rahul is 29th from the left end. What is Rahul\'s position from the right end?'), '12th');
  assert.equal(ask('row_position', 'In a row of boys, Amit is 5th from the left end and 28th from the right end. How many boys are there in the row?'), '32');
  assert.equal(ask('row_position', 'In a row of girls, Rina is 11th from either end. How many girls are there in the row?'), '21');
  assert.equal(ask('class_rank', 'In a class, Amit ranks 6th from the top and 22nd from the bottom among the students who passed. 9 students failed and 4 students were absent from the examination. How many students are there in the class?'), '40');
  assert.equal(ask('persons_between', 'In a row of 51 boys, Tapan is 14th from the left end and Rahul is 5th from the right end. How many boys are there between Tapan and Rahul?'), '32');
  assert.equal(ask('persons_between', 'In a row of 23 girls, Rima is 8th from the left end and Mita is 19th from the right end. How many girls are there between Rima and Mita?'), '2');
  assert.equal(ask('persons_between', 'In a row of persons, Amit is 10th from the left end and Puja is 12th from the right end. Amit is to the left of Puja, and there are 6 persons between them. How many persons are there in the row?'), '28');
  assert.equal(ask('persons_between', 'In a row of persons, Amit is 10th from the left end and Puja is 12th from the right end. Amit is to the right of Puja, and there are 6 persons between them. How many persons are there in the row?'), '14');
  assert.equal(ask('swap_positions', 'In a row of students, Amit is 10th from the left end and Rahul is 9th from the right end. They interchange their positions, and now Amit is 15th from the left end. How many students are there in the row?'), '23');
  assert.equal(ask('comparison_ranking', 'Five friends A, B, C, D and E are of different heights. A is taller than B but shorter than C. D is taller than C. E is shorter than B. Who is the second tallest?'), 'C');
  assert.throws(() => ask('comparison_ranking', 'Four friends A, B, C and D are of different heights. A is taller than B. C is taller than D. Who is the tallest?'), /expected one answer/);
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
    assert.ok(!BN.test(q.solution.shortcut.en) && BN.test(q.solution.shortcut.bn));
    assert.ok(q.solution.steps.length >= 2 && q.solution.steps.length <= 4);
    assert.ok(!/\$|\*|undefined|NaN|null/.test(q.stem.en + q.stem.bn), q.stem.en);
    assert.ok(!/-(এর|কে)/.test(q.stem.bn.replace(/[A-Z]-(এর|কে)/g, '')), `Bengali names take the suffix without a hyphen: ${q.stem.bn}`);
  }
});

test('pattern keys exist in the pattern guide, and every difficulty band 1-5 is present', () => {
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  for (const q of QS) assert.ok(keys.has(q.pattern), q.pattern);
  for (const k of keys) assert.ok(QS.some((q) => q.pattern === k), `pattern ${k} has generated questions`);
  const bands = new Set(QS.map((q) => q.difficulty));
  for (const d of [1, 2, 3, 4, 5]) assert.ok(bands.has(d), `difficulty ${d}`);
  for (const q of QS) assert.ok(Number.isInteger(q.difficulty) && q.expected_time_sec > 0 && q.subtopic);
});
