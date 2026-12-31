'use strict';

/**
 * Reasoning: Venn Diagrams. Every question of the exported set file and about 400 fresh
 * ones are solved again from the English text and the figure JSON only:
 *   - class relations come from a table written here (numbers are counted), and are
 *     compared with the circles' centres and radii;
 *   - numbers, letters and shading are located with geometry written here;
 *   - word problems are solved by trying the sizes of the separate regions.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_venn_diagram');
const patternsDoc = require('../db/patterns/reasoning/venn_diagram');
const exported = require(path.join(__dirname, '../db/question_sets/reasoning/venn_diagram.json'));

const BN = /[ঀ-৿]/;
const FIGURE = /\n```figure\n([\s\S]*?)\n```/;

// ───────────────────────────── what is true about the classes ─────────────────────────────
// "a>b c" : every a is a b, and a c.  Anything not listed here or under SOME has no common member.
const EVERY = {
  Sparrows: ['Birds'], Crows: ['Birds'], Parrots: ['Birds'], Birds: ['Animals'], Tigers: ['Mammals'], Cows: ['Mammals'],
  Goats: ['Mammals'], Cats: ['Mammals'], Dogs: ['Mammals'], Elephants: ['Mammals'], Mice: ['Mammals'], Mammals: ['Animals'],
  Ants: ['Insects'], Bees: ['Insects'], Insects: ['Animals'],
  Mothers: ['Women', 'Parents'], Fathers: ['Men', 'Parents'], Wives: ['Women'], Widows: ['Women'], Women: ['Human beings'],
  Men: ['Human beings'], Doctors: ['Human beings'], Teachers: ['Human beings'], Singers: ['Human beings'],
  Players: ['Human beings'], Farmers: ['Human beings'],
  Squares: ['Rectangles', 'Geometrical figures'], Rectangles: ['Quadrilaterals'], Triangles: ['Geometrical figures'],
  Roses: ['Flowers'], Lotuses: ['Flowers'], Mangoes: ['Fruits'], Bananas: ['Fruits'], Tables: ['Furniture'], Chairs: ['Furniture'],
  Cricket: ['Games'], Football: ['Games'], Buses: ['Vehicles'], Trucks: ['Vehicles'], Gold: ['Metals'], Silver: ['Metals'],
};
const SOME = `
Doctors Women, Doctors Men, Doctors Players, Doctors Singers, Doctors Mothers,
Teachers Women, Teachers Men, Teachers Singers, Teachers Fathers, Teachers Mothers,
Singers Women, Singers Farmers, Singers Fathers, Singers Students, Singers Players,
Players Men, Players Women, Players Students, Farmers Fathers, Farmers Women, Farmers Men,
Lawyers Authors, Lawyers Women, Authors Women, Authors Mothers, Graduates Farmers, Graduates Women,
Students Boys, Students Girls,
Farmers Brothers, Farmers Sisters, Farmers Widows, Authors Wives, Teachers Players
`.split(',').map((p) => p.trim().split(' '));

// Number classes are counted over the first 2000 natural numbers.
const NUMBERS = Array.from({ length: 2000 }, (_, i) => i + 1);
function numberSet(name) {
  let m;
  if ((m = /^Multiples of (\d+)$/.exec(name))) return new Set(NUMBERS.filter((n) => n % Number(m[1]) === 0));
  if (name === 'Even numbers') return new Set(NUMBERS.filter((n) => n % 2 === 0));
  if (name === 'Odd numbers') return new Set(NUMBERS.filter((n) => n % 2 === 1));
  if (name === 'Natural numbers') return new Set(NUMBERS);
  return null;
}
const above = (a) => (EVERY[a] ?? []).flatMap((b) => [b, ...above(b)]);
const below = (a) => [a, ...Object.keys(EVERY).filter((x) => above(x).includes(a))];
function relation(a, b) {
  const [na, nb] = [numberSet(a), numberSet(b)];
  if (na || nb) {
    if (!na || !nb) return '|';
    const common = [...na].filter((n) => nb.has(n)).length;
    if (common === na.size) return '<';
    if (common === nb.size) return '>';
    return common ? 'x' : '|';
  }
  if (above(a).includes(b)) return '<';
  if (above(b).includes(a)) return '>';
  const meet = below(a).some((x) => below(b).some((y) => x === y || SOME.some(([p, q]) => (p === x && q === y) || (p === y && q === x))));
  return meet ? 'x' : '|';
}

// ───────────────────────────── geometry ─────────────────────────────
function corners(s) {
  return s.k === 'r' ? [[s.x, s.y], [s.x + s.w, s.y], [s.x + s.w, s.y + s.h], [s.x, s.y + s.h]] : s.pts;
}
function contains(s, x, y) {
  if (s.k === 'c') return (x - s.x) ** 2 + (y - s.y) ** 2 < s.r ** 2;
  if (s.k === 'r') return x > s.x && y > s.y && x < s.x + s.w && y < s.y + s.h;
  // winding by crossing count, upwards ray
  let odd = false;
  const p = s.pts;
  for (let i = 0; i < p.length; i++) {
    const [[ax, ay], [bx, by]] = [p[i], p[(i + 1) % p.length]];
    if ((ax > x) !== (bx > x) && y > ay + ((x - ax) / (bx - ax)) * (by - ay)) odd = !odd;
  }
  return odd;
}
function distance(s, x, y) {
  if (s.k === 'c') return Math.abs(Math.sqrt((x - s.x) ** 2 + (y - s.y) ** 2) - s.r);
  const p = corners(s);
  return Math.min(...p.map(([ax, ay], i) => {
    const [bx, by] = p[(i + 1) % p.length];
    const [dx, dy] = [bx - ax, by - ay];
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(ax + t * dx - x, ay + t * dy - y);
  }));
}
/** Which of the named shapes hold the point, as a string like "101". */
const keyAt = (shapes, x, y) => shapes.map((s) => (contains(s, x, y) ? '1' : '0')).join('');
const kindName = (s) => (s.k === 'c' ? 'circle' : s.k === 'p' ? 'triangle' : Math.abs(s.w - s.h) < 0.05 ? 'square' : 'rectangle');

/** A mark must sit inside one region, clear of every line. */
function markKey(shapes, t) {
  const halfW = (0.31 * t.z * t.s.length);
  const halfH = 0.36 * t.z;
  const key = keyAt(shapes, t.x, t.y);
  for (const s of shapes) assert.ok(distance(s, t.x, t.y) >= 0.65 * t.z, `mark ${t.s} too near a line (${distance(s, t.x, t.y).toFixed(1)})`);
  for (const dx of [-halfW, halfW]) for (const dy of [-halfH, halfH]) assert.equal(keyAt(shapes, t.x + dx, t.y + dy), key, `mark ${t.s} crosses a line`);
  return key;
}

/** Relation of two drawn circles, with a visible gap. */
function circleRelation(a, b) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  assert.ok(Math.abs(d - (a.r + b.r)) >= 2.5 && Math.abs(d - Math.abs(a.r - b.r)) >= 2.5, 'circles almost touch');
  if (d > a.r + b.r) return '|';
  if (d < Math.abs(a.r - b.r)) return a.r < b.r ? '<' : '>';
  return 'x';
}
const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
/** Can the three circles be given the three names so that every pair is right? */
function pictureFits(panel, names) {
  assert.equal(panel.shapes.length, 3);
  assert.ok(panel.shapes.every((s) => s.k === 'c' && s.x - s.r >= 0 && s.x + s.r <= 100 && s.y - s.r >= 0 && s.y + s.r <= 100));
  const fits = ORDERS.some((o) => [[0, 1], [0, 2], [1, 2]].every(([i, j]) => circleRelation(panel.shapes[o[i]], panel.shapes[o[j]]) === relation(names[i], names[j])));
  if (fits && [[0, 1], [0, 2], [1, 2]].every(([i, j]) => relation(names[i], names[j]) === 'x')) {
    let triple = false;
    for (let x = 1; x < 100; x++) for (let y = 1; y < 100; y++) if (keyAt(panel.shapes, x, y) === '111') triple = true;
    assert.ok(triple, `the three circles need a common part: ${names}`);
  }
  return fits;
}
const namesIn = (text) => text.split(/, | and /);

// ───────────────────────────── conditions in words ─────────────────────────────
/** "play cricket and chess but do not play football or carrom" -> test on the sets a region is in. */
function condition(words, sets) {
  let m;
  const size = (v) => [...v].filter(Boolean).length;
  if (words === 'belong to all three groups') return (v) => size(v) === 3;
  if ((m = /^belong to (exactly two|at least two|only one|at least one) of the (?:two|three) groups$/.exec(words))) {
    return { 'exactly two': (v) => size(v) === 2, 'at least two': (v) => size(v) >= 2, 'only one': (v) => size(v) === 1, 'at least one': (v) => size(v) >= 1 }[m[1]];
  }
  const index = (verb, noun) => {
    const i = sets.findIndex((s) => s === `${verb} ${noun}`);
    assert.ok(i >= 0, `unknown group "${verb} ${noun}" in "${words}"`);
    return i;
  };
  if ((m = /^(\w+) (\w+) or \1 (\w+) \(or both\)$/.exec(words))) {
    const [a, b] = [index(m[1], m[2]), index(m[1], m[3])];
    return (v) => v[a] || v[b];
  }
  m = /^(\w+) ([\w ]+?)(?: in all)?(?: but (?:do not \1|are not) ([\w ]+))?$/.exec(words);
  assert.ok(m, `unparsed condition: ${words}`);
  const yes = m[2].split(' and ').map((n) => index(m[1], n));
  const no = m[3] ? m[3].split(' or ').map((n) => index(m[1], n)) : [];
  return (v) => yes.every((i) => v[i]) && !no.some((i) => v[i]);
}

/** Legend -> the shapes in the order it names them, and what each stands for. */
function legendOf(sentence, panel) {
  const parts = [...sentence.matchAll(/the (circle|square|triangle|rectangle) shows the (\w+) who (\w+ \w+)/g)];
  assert.ok(parts.length >= 2, sentence);
  const outlines = panel.shapes.filter((s) => s.k !== 't' && s.f !== 2);
  assert.equal(outlines.length, parts.length, 'one outline for each shape in the legend');
  const shapes = parts.map(([, kind]) => {
    const found = outlines.filter((s) => kindName(s) === kind);
    assert.equal(found.length, 1, `exactly one ${kind}`);
    return found[0];
  });
  return { shapes, sets: parts.map((p) => p[3]), unit: parts[0][2] };
}
const vector = (key) => [...key].map((c) => c === '1');

function solveRead(text, panel, options) {
  const cut = text.indexOf('. ');
  const { shapes, sets } = legendOf(text.slice(0, cut), panel);
  const question = text.slice(cut + 2);
  const marks = panel.shapes.filter((s) => s.k === 't');
  const regions = marks.map((t) => ({ s: t.s, v: vector(markKey(shapes, t)) }));
  assert.ok(regions.every((r) => r.v.some(Boolean)), 'every mark is inside a shape');
  assert.equal(new Set(regions.map((r) => r.v.join())).size, regions.length, 'one mark in a region');
  assert.equal(new Set(regions.map((r) => r.s)).size, regions.length, 'all marks differ');
  marks.forEach((a, i) => marks.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= a.z, 'marks collide')));
  // every region that exists on the picture carries a mark
  for (let x = 1; x < 100; x += 0.5) {
    for (let y = 1; y < 100; y += 0.5) {
      const v = vector(keyAt(shapes, x, y));
      if (v.some(Boolean) && shapes.every((s) => distance(s, x, y) > 3)) assert.ok(regions.some((r) => r.v.join() === v.join()), `region ${v} has no mark`);
    }
  }
  let m;
  if ((m = /^Which letter shows the \w+ who (.+)\?$/.exec(question))) {
    const f = condition(m[1], sets);
    const hit = regions.filter((r) => f(r.v));
    assert.equal(hit.length, 1, question);
    return hit[0].s;
  }
  if ((m = /^Which letters together show all the \w+ who (.+)\?$/.exec(question))) {
    const f = condition(m[1], sets);
    const want = regions.filter((r) => f(r.v)).map((r) => r.s).sort().join();
    const hit = options.filter((o) => o.split(/, | and /).sort().join() === want);
    assert.equal(hit.length, 1, `${question}: ${want} in ${options}`);
    return hit[0];
  }
  const sum = (f) => String(regions.filter((r) => f(r.v)).reduce((a, r) => a + Number(r.s), 0));
  if (/^How many \w+ are shown in the figure altogether\?$/.test(question)) return sum(() => true);
  m = /^How many \w+ (.+)\?$/.exec(question);
  return sum(condition(m[1], sets));
}

function solveShaded(text, panel, options) {
  const cut = text.indexOf('. ');
  const { shapes, sets, unit } = legendOf(text.slice(0, cut), panel);
  const grey = panel.shapes.filter((s) => s.f === 2);
  assert.ok(grey.length >= 1, 'something is shaded');
  const shaded = new Set();
  const plain = new Set();
  for (let x = 0.7; x < 100; x += 0.9) {
    for (let y = 0.7; y < 100; y += 0.9) {
      if (shapes.some((s) => distance(s, x, y) < 0.8)) continue;
      (grey.some((g) => contains(g, x, y)) ? shaded : plain).add(keyAt(shapes, x, y));
    }
  }
  for (const k of shaded) assert.ok(!plain.has(k), `region ${k} is only partly shaded`);
  assert.ok(shaded.size >= 1 && !shaded.has('0'.repeat(shapes.length)), 'shading stays inside the shapes');
  const everywhere = [...new Set([...shaded, ...plain])].filter((k) => k.includes('1'));
  const hits = options.filter((o) => {
    const prefix = `${unit[0].toUpperCase()}${unit.slice(1)} who `;
    assert.ok(o.startsWith(prefix), o);
    const f = condition(o.slice(prefix.length), sets);
    return everywhere.every((k) => f(vector(k)) === shaded.has(k));
  });
  assert.equal(hits.length, 1, `shaded ${[...shaded]}: ${options}`);
  return hits[0];
}

// ───────────────────────────── word problems ─────────────────────────────
/** Try every size of the regions the facts speak about; the asked size must come out the same. */
function solveWords(text) {
  const pct = /What per cent/.test(text);
  const m = /^(.*?)\. (How many|What per cent) (.+)\?$/.exec(text);
  assert.ok(m, `unparsed: ${text}`);
  const facts = m[1].split(', ');
  const head = facts.shift();
  const items = [...new Set([...text.matchAll(/\b(tea|coffee|milk|cricket|football|chess|Bengali|Hindi|English|newspaper [XYZ]|mangoes|bananas|guavas)\b/g)].map((x) => x[1]))];
  const n = items.length;
  assert.ok(n === 2 || n === 3, `${n} groups: ${text}`);
  const atoms = Array.from({ length: 2 ** n }, (_, i) => i);
  const bit = (name) => { const i = items.indexOf(name); assert.ok(i >= 0, name); return 1 << i; };
  const ITEM = '(newspaper [XYZ]|\\w+)';
  const region = (words) => {
    let x;
    const re = (s) => new RegExp(`^${s}$`).exec(words);
    if (re('(?:\\w+) all three')) return (a) => a === 7;
    if ((x = re(`(?:\\w+) both ${ITEM} and ${ITEM}`))) { const b = bit(x[1]) | bit(x[2]); return (a) => (a & b) === b; }
    if ((x = re(`(?:\\w+) only ${ITEM}`))) { const b = bit(x[1]); return (a) => a === b; }
    if (re('(?:\\w+) at least one of the (?:two|three)') || re(`(?:\\w+) at least one of ${ITEM} and ${ITEM}(?: or both)?`)) return (a) => a > 0;
    if (re(`(?:\\w+) neither ${ITEM} nor ${ITEM}`) || re('do not \\w+ any of the three')) return (a) => a === 0;
    if ((x = re('(?:\\w+) (exactly one|exactly two|at least two) of the three'))) {
      const size = (a) => [1, 2, 4].filter((b) => a & b).length;
      return { 'exactly one': (a) => size(a) === 1, 'exactly two': (a) => size(a) === 2, 'at least two': (a) => size(a) >= 2 }[x[1]];
    }
    if ((x = re(`(?:\\w+) ${ITEM} and ${ITEM} but not ${ITEM}`))) { const b = bit(x[1]) | bit(x[2]); bit(x[3]); return (a) => a === b; }
    if ((x = re(`(?:\\w+) ${ITEM}`))) { const b = bit(x[1]); return (a) => Boolean(a & b); }
    throw new Error(`unparsed words: ${words} (${text})`);
  };
  const rules = [];
  let total = pct ? 100 : null;
  const t = /^(?:In a survey of|Out of|In a group of|In a locality of) (\d+) /.exec(head);
  if (t) total = Number(t[1]);
  else assert.ok(/^(In a group of [a-z]+|In a town)$/.test(head), `unparsed opening: ${head}`);
  if (total !== null) rules.push([() => true, total]);
  for (const fact of facts) {
    let x;
    if (/^and everyone \w+ at least one of the two$/.test(fact)) rules.push([(a) => a === 0, 0]);
    else {
      assert.ok((x = /^(\d+)%? (.+)$/.exec(fact)), `unparsed fact: ${fact}`);
      rules.push([region(x[2]), Number(x[1])]);
    }
  }
  const asked = /^persons are there altogether$/.test(m[3]) ? () => true : region(m[3]);
  const used = atoms.filter((a) => rules.some(([f]) => f(a)) || asked(a));
  const limit = Math.max(...rules.map(([, v]) => v), total ?? 0);
  // Row-reduce the facts, then try every value of the regions they leave open.
  const rows = rules.map(([f, v]) => [...used.map((a) => (f(a) ? 1 : 0)), v]);
  const pivots = [];
  let r = 0;
  for (let c = 0; c < used.length && r < rows.length; c++) {
    const p = rows.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-9);
    if (p < 0) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    rows[r] = rows[r].map((v) => v / rows[r][c]);
    rows.forEach((row, i) => { if (i !== r) rows[i] = row.map((v, k) => v - row[c] * rows[r][k]); });
    pivots.push(c);
    r += 1;
  }
  assert.ok(rows.slice(r).every((row) => Math.abs(row.at(-1)) < 1e-9), `facts contradict: ${text}`);
  const open = used.map((_, c) => c).filter((c) => !pivots.includes(c));
  assert.ok(open.length <= 2, `too little information: ${text}`);
  const answers = new Set();
  const tryOpen = (k, value) => {
    if (k < open.length) {
      for (let v = 0; v <= limit; v++) { value[open[k]] = v; tryOpen(k + 1, value); }
      return;
    }
    for (let i = 0; i < pivots.length; i++) {
      const v = rows[i].at(-1) - open.reduce((s, c) => s + rows[i][c] * value[c], 0);
      if (v < -1e-9 || Math.abs(v - Math.round(v)) > 1e-9) return;
      value[pivots[i]] = Math.round(v);
    }
    answers.add(used.reduce((s, a, c) => s + (asked(a) ? value[c] : 0), 0));
  };
  tryOpen(0, []);
  assert.equal(answers.size, 1, `answers ${[...answers].slice(0, 5)}: ${text}`);
  return `${[...answers][0]}${pct ? '%' : ''}`;
}

// ───────────────────────────── one solver for all ─────────────────────────────
/** q = { pattern, en, options }  ->  the text of the right option. */
function solve({ pattern, en, options }) {
  const fig = FIGURE.exec(en);
  const data = fig ? JSON.parse(fig[1]) : null;
  const text = en.replace(FIGURE, '');
  if (pattern === 'best_picture') {
    const m = /relation among (.+)\?$|these three: (.+)\.$|Three groups are given: (.+?)\. Which|correctly stands for (.+)\?$/.exec(text);
    const names = namesIn(m.slice(1).find(Boolean));
    assert.equal(names.length, 3);
    assert.equal(data.options.length, 4);
    const hits = data.options.map((p, i) => (pictureFits(p, names) ? `Figure ${'ABCD'[i]}` : null)).filter(Boolean);
    assert.equal(hits.length, 1, `${names}: ${hits}`);
    return hits[0];
  }
  if (pattern === 'which_group') {
    const hits = options.filter((o) => pictureFits(data.panels[0], o.split(', ')));
    assert.equal(hits.length, 1, `${options}: ${hits}`);
    return hits[0];
  }
  if (pattern === 'read_regions') return solveRead(text, data.panels[0], options);
  if (pattern === 'shaded_region') return solveShaded(text, data.panels[0], options);
  assert.ok(!data);
  return solveWords(text);
}

// ───────────────────────────── the questions ─────────────────────────────
function fromFile(q) {
  return { id: q.k, pattern: q.pattern, d: q.d, en: q.q.en, bn: q.q.bn, options: q.o, optionsBn: q.obn ?? q.o, key: q.o[0], steps: q.steps, time: q.time, short: q.short };
}
function fromBody(b, i) {
  return {
    id: `new-${i}`, pattern: b.pattern, d: b.difficulty, en: b.stem.en, bn: b.stem.bn,
    options: b.options.map((o) => o.text.en), optionsBn: b.options.map((o) => o.text.bn),
    key: b.options.find((o) => o.oid === b.correct_option_id).text.en,
    at: b.options.findIndex((o) => o.oid === b.correct_option_id),
    steps: b.solution.steps, time: b.expected_time_sec, short: b.solution.shortcut, traps: b.solution.traps,
  };
}
seed(777);
const gens = gen.topics[0].gens;
const fresh = [];
for (let i = 0; fresh.length < 420 && i < 900; i++) {
  const b = gens[(i * 7) % gens.length]();
  if (b) fresh.push(fromBody(b, i));
}
const filed = exported.questions.map(fromFile);
const all = [...filed, ...fresh];

test('180 filed and 420 fresh questions, the difficulty mix of the file', () => {
  assert.equal(filed.length, 180);
  assert.equal(fresh.length, 420);
  const share = [1, 2, 3, 4, 5].map((d) => filed.filter((q) => q.d === d).length / 1.8);
  [15, 25, 30, 20, 10].forEach((want, i) => assert.ok(Math.abs(share[i] - want) <= 3, `difficulty ${i + 1}: ${share[i]}%`));
  assert.equal(new Set(filed.map((q) => q.en)).size, filed.length, 'no question twice');
});

test('every key is the one and only right option, solved again from the text and the picture', () => {
  for (const q of all) {
    let want;
    try { want = solve(q); } catch (e) { throw new Error(`${q.id} ${q.pattern}: ${e.message}\n${q.en}`); }
    assert.equal(q.key, want, `${q.id}\n${q.en}\n${q.options}`);
    assert.equal(q.options.filter((o) => o === want).length, 1);
  }
});

test('the checker itself catches wrong things', () => {
  assert.equal(solveWords('Out of 100 people, 60 like tea, 50 like coffee, 30 like both tea and coffee. How many like neither tea nor coffee?'), '20');
  assert.equal(solveWords('In a group of people, 7 like both tea and coffee, 2 like all three, 9 like milk. How many like tea and coffee but not milk?'), '5');
  assert.throws(() => solveWords('In a group of people, 6 like tea, 5 like coffee. How many like both tea and coffee?'), /answers|information/);
  assert.equal(relation('Mothers', 'Women'), '<');
  assert.equal(relation('Men', 'Women'), '|');
  assert.equal(relation('Doctors', 'Women'), 'x');
  assert.equal(relation('Multiples of 12', 'Multiples of 3'), '<');
  const circle = { k: 'c', x: 50, y: 50, r: 30, f: 0 };
  assert.throws(() => markKey([circle], { x: 79, y: 50, s: '12', z: 7 }));
});

test('four options, two clean languages, same numbers, sensible solutions', () => {
  const digits = (s) => (s.replace(FIGURE, '').match(/\d+/g) ?? []).sort().join();
  for (const q of all) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, q.id);
    assert.equal(new Set(q.optionsBn).size, 4, q.id);
    assert.equal(FIGURE.exec(q.en)?.[1], FIGURE.exec(q.bn)?.[1], 'the same picture in both languages');
    assert.ok(!BN.test(q.en), q.en);
    assert.ok(BN.test(q.bn.replace(FIGURE, '')), q.bn);
    assert.equal(digits(q.bn), digits(q.en), `${q.id}: ${q.en}\n${q.bn}`);
    q.options.forEach((o, i) => {
      assert.ok(!BN.test(o), o);
      if (/[A-Za-z]{3}/.test(o)) assert.ok(BN.test(q.optionsBn[i]), q.optionsBn[i]);
      assert.equal(digits(q.optionsBn[i]), digits(o));
    });
    assert.ok(q.steps.length >= 2 && q.steps.length <= 5, q.id);
    for (const s of q.steps) assert.ok(!BN.test(s.en) && BN.test(s.bn), s.en);
    if (q.short) assert.ok(!BN.test(q.short.en) && BN.test(q.short.bn));
    for (const t of q.traps ?? []) assert.ok(!BN.test(t.note.en) && BN.test(t.note.bn), t.note.en);
    assert.ok(q.time >= 30 && q.time <= 90, `${q.id}: ${q.time}`);
    assert.ok(!/undefined|NaN|null|আপনি|করুন|দিন\b/.test(q.en + q.bn + JSON.stringify(q.steps)), q.id);
  }
});

test('the key is not always in the same place', () => {
  const at = new Set(fresh.map((q) => q.at));
  assert.equal(at.size, 4);
  const letters = filed.filter((q) => q.pattern === 'best_picture').map((q) => q.key);
  for (const L of 'ABCD') assert.ok(letters.filter((k) => k === `Figure ${L}`).length >= 5, `picture ${L} is rarely the key`);
});

test('pattern keys match the pattern guide both ways', () => {
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  for (const q of all) assert.ok(keys.has(q.pattern), q.pattern);
  for (const k of keys) assert.ok(filed.some((q) => q.pattern === k), `no question for ${k}`);
});

module.exports = { solve };
