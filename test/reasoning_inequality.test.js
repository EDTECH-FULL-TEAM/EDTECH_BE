'use strict';

/**
 * Reasoning: Inequality. Every answer is re-derived from the English question text
 * by a method that shares nothing with the generator (which tries every ranking):
 * here the signs ≥ and > are edges of a graph, and what follows is its closure,
 * remembering whether a path contains a strict step.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_inequality');
const patternsDoc = require('../db/patterns/reasoning/inequality');
const lesson = require('../db/lessons/reasoning/inequality');
const set = require('../db/question_sets/reasoning/inequality.json');
const { toQuestion, checkSet } = require('../scripts/seedQuestionSets');

const BN = /[ঀ-৿]/;
const SIGN = '(>|≥|=|≤|<)';
const RELATION = new RegExp(`^([A-Z]) ${SIGN} ([A-Z])$`);

// ───────────────────────────── graph closure ─────────────────────────────
function relation(text) {
  const m = RELATION.exec(text.trim());
  if (!m) throw new Error(`not a relation: ${text}`);
  return { a: m[1], op: m[2], b: m[3] };
}
/** "A ≥ B = C < D" → the three relations. */
function chainRelations(text) {
  const parts = text.trim().split(' ');
  assert.ok(parts.length >= 3 && parts.length % 2 === 1, `bad chain: ${text}`);
  const out = [];
  for (let i = 0; i + 2 < parts.length; i += 2) out.push(relation(parts.slice(i, i + 3).join(' ')));
  return out;
}
/** g.get('A>B') = 2 means A > B follows, 1 means A ≥ B follows. */
function closure(relations) {
  const g = new Map();
  const nodes = new Set();
  const edge = (x, y, w) => { nodes.add(x); nodes.add(y); if ((g.get(x + y) ?? 0) < w) g.set(x + y, w); };
  for (const { a, op, b } of relations) {
    if (op === '>') edge(a, b, 2);
    if (op === '≥') edge(a, b, 1);
    if (op === '<') edge(b, a, 2);
    if (op === '≤') edge(b, a, 1);
    if (op === '=') { edge(a, b, 1); edge(b, a, 1); }
  }
  for (const k of nodes) for (const i of nodes) for (const j of nodes) {
    const x = g.get(i + k);
    const y = g.get(k + j);
    if (x && y && (g.get(i + j) ?? 0) < Math.max(x, y)) g.set(i + j, Math.max(x, y));
  }
  for (const n of nodes) assert.ok((g.get(n + n) ?? 1) === 1, 'the statements contradict each other');
  return g;
}
/** Which of >, =, < can still be the case between a and b. */
function possible(g, a, b) {
  const ab = g.get(a + b) ?? 0;
  const ba = g.get(b + a) ?? 0;
  if (ab === 2) return ['>'];
  if (ba === 2) return ['<'];
  if (ab && ba) return ['='];
  if (ab) return ['>', '='];
  if (ba) return ['<', '='];
  return ['>', '=', '<'];
}
const ALLOWS = { '>': ['>'], '≥': ['>', '='], '=': ['='], '≤': ['<', '='], '<': ['<'] };
const sure = (g, c) => possible(g, c.a, c.b).every((p) => ALLOWS[c.op].includes(p));
/** True, but a stronger sign also follows (A ≥ C when A > C): a question must never hinge on this. */
const weak = (g, c) => sure(g, c) && ((c.op === '≥' || c.op === '≤') && possible(g, c.a, c.b).length === 1);
/** Must c or d be true? Suppose c is false in each possible way and see whether d is then forced. */
function oneMustHold(relations, c, d) {
  const g = closure(relations);
  return possible(g, c.a, c.b).filter((p) => !ALLOWS[c.op].includes(p))
    .every((p) => sure(closure([...relations, { a: c.a, op: p, b: c.b }]), d));
}

// ───────────────────────────── reading the question ─────────────────────────────
const MEANING = [
  [/^X (>|≥|=|≤|<) Y$/, (m) => m[1]],
  [/^X is greater than Y$/, () => '>'],
  [/^X is smaller than Y$/, () => '<'],
  [/^X is greater than or equal to Y$/, () => '≥'],
  [/^X is smaller than or equal to Y$/, () => '≤'],
  [/^X is equal to Y$/, () => '='],
  [/^X is neither smaller than nor equal to Y$/, () => '>'],
  [/^X is neither greater than nor equal to Y$/, () => '<'],
  [/^X is neither greater than nor smaller than Y$/, () => '='],
  [/^X is not smaller than Y$/, () => '≥'],
  [/^X is not greater than Y$/, () => '≤'],
];
const after = (s, label) => {
  const m = new RegExp(`\\n${label}:\\n([^\\n]+)`).exec(s);
  return m && m[1];
};
function symbolTable(s) {
  const table = new Map();
  for (const m of s.matchAll(/^([A-Z]) ([@#%&©]) ([A-Z]) means (.+)\.$/gm)) {
    const [, x, sym, y, words] = m;
    const plain = words.replace(new RegExp(`\\b${x}\\b`), '\u0001').replace(new RegExp(`\\b${y}\\b`), 'Y').replace('\u0001', 'X');
    const hit = MEANING.find(([re]) => re.test(plain));
    assert.ok(hit, `unparsed meaning: ${words}`);
    table.set(sym, hit[1](hit[0].exec(plain)));
  }
  if (table.size) assert.deepEqual([...table.values()].sort(), Object.keys(ALLOWS).sort(), 'five different meanings');
  return table;
}
function parse(s) {
  const table = symbolTable(s);
  const decode = (t) => (table.size ? t.replace(/[@#%&©]/g, (c) => table.get(c)) : t);
  const conclusions = [...s.matchAll(/^(I{1,3})\. (.+)$/gm)].map((m, i) => {
    assert.equal(m[1].length, i + 1, 'conclusions numbered in order');
    return relation(decode(m[2]));
  });
  let relations = null;
  const list = after(s, 'Statements');
  if (list) relations = list.split(/, | and /).map((t) => relation(decode(t)));
  const chain = after(s, 'Statement');
  if (chain) relations = chainRelations(chain);
  return { relations, conclusions };
}

/** The truth values a "which conclusions" option claims. */
function claim(option, n) {
  if (option === (n === 2 ? 'Neither conclusion I nor II is true' : 'None of the conclusions is true')) return '0'.repeat(n);
  if (option === 'Both the conclusions I and II are true' || option === 'All the conclusions I, II and III are true') return '1'.repeat(option.startsWith('Both') ? 2 : 3);
  if (option === 'Either conclusion I or conclusion II is true') return 'either';
  if (option === 'Either conclusion I or II, and also conclusion III, are true') return 'either+III';
  if (option === 'Only either conclusion I or II is true') return 'either';
  const m = /^Only conclusions? ([I ]+(?:and I+)?) (?:is|are) true$/.exec(option);
  if (!m) throw new Error(`unparsed option: ${option}`);
  const named = m[1].split(' and ');
  return ['I', 'II', 'III'].slice(0, n).map((r) => (named.includes(r) ? '1' : '0')).join('');
}
function solveConclusions(s, options) {
  const { relations, conclusions } = parse(s);
  const g = closure(relations);
  const n = conclusions.length;
  assert.ok(n === 2 || n === 3, s);
  for (const c of conclusions) {
    assert.ok(g && [c.a, c.b].every((x) => relations.some((r) => r.a === x || r.b === x)), `unknown letter: ${s}`);
    assert.ok(!weak(g, c), `a weaker-than-possible conclusion: ${s}`);
  }
  const truth = conclusions.map((c) => (sure(g, c) ? '1' : '0')).join('');
  const pairs = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (truth[i] === '0' && truth[j] === '0' && oneMustHold(relations, conclusions[i], conclusions[j])) pairs.push([i, j]);
    }
  }
  const offersEither = options.some((o) => /\beither\b/i.test(o));
  let want = truth;
  if (pairs.length) {
    assert.ok(offersEither, `an "either" case without an "either" option: ${s}`);
    assert.deepEqual(pairs, [[0, 1]], s);
    const [c, d] = conclusions;
    assert.ok(c.a === d.a && c.b === d.b, `either-or must compare the same two letters: ${s}`);
    assert.ok(possible(g, c.a, c.b).every((p) => !(ALLOWS[c.op].includes(p) && ALLOWS[d.op].includes(p))), `the pair must not overlap: ${s}`);
    if (n === 2) want = 'either';
    else want = truth[2] === '1' ? 'either+III' : 'either';
  }
  const matching = options.filter((o) => claim(o, n) === want);
  assert.equal(matching.length, 1, `${s}\n${options}`);
  return matching[0];
}

function only(list, s) {
  assert.equal(list.length, 1, `expected one answer, got ${list.length}: ${s}`);
  return list[0];
}
function solve(s, options) {
  let m;
  if (/\nConclusions:\n/.test(s)) return solveConclusions(s, options);
  if ((m = /^(?:If the expression|Read the chain|Three of the relations).*\n\nExpression: (.+)$/.exec(s))) {
    const g = closure(chainRelations(m[1]));
    const not = /NOT definitely true|does not definitely follow/.test(s);
    return only(options.filter((o) => {
      const c = relation(o);
      assert.ok(not || !weak(g, c) || options.every((x) => x === o || !sure(g, relation(x))), s);
      assert.ok(!weak(g, c), `weaker-than-possible option: ${s} ${o}`);
      return sure(g, c) !== not;
    }), s);
  }
  const exactly = (rels, concs) => {
    const g = closure(rels);
    const all = concs.every((c) => sure(g, c));
    if (all) assert.ok(concs.every((c) => !weak(g, c)), `true only in a weaker form: ${s}`);
    return all;
  };
  if ((m = /^Which sign should replace the question mark \(\?\) so that (.+?) is definitely true\?\n\nExpression: (.+)$/.exec(s))
    || (m = /^In the expression below, one sign is missing\. Which sign makes the conclusion (.+?) definitely true\?\n\nExpression: (.+)$/.exec(s))) {
    const conc = relation(m[1]);
    const expr = m[2];
    assert.equal(expr.split('?').length, 2, s);
    return only(options.filter((o) => exactly(chainRelations(expr.replace('?', /^Sign (.)$/.exec(o)[1])), [conc])), s);
  }
  if ((m = /^Which signs should fill the blanks \(1\) and \(2\), in that order, so that (.+?) is definitely true\?\n\nExpression: (.+)$/.exec(s))
    || (m = /^Two signs are missing in the expression, marked \(1\) and \(2\)\. Choose the pair that makes (.+?) definitely true\.\n\nExpression: (.+)$/.exec(s))) {
    const conc = relation(m[1]);
    const expr = m[2];
    return only(options.filter((o) => {
      const [, x, y] = /^First (.), then (.)$/.exec(o);
      return exactly(chainRelations(expr.replace('(1)', x).replace('(2)', y)), [conc]);
    }), s);
  }
  if ((m = /^In which of the following expressions are both (.+?) and (.+?) definitely true\?$/.exec(s))
    || (m = /^Which of the following expressions makes (.+?) definitely true\?$/.exec(s))
    || (m = /^In which of the following expressions is (.+?) definitely true\?$/.exec(s))) {
    const concs = m.slice(1).map(relation);
    return only(options.filter((o) => exactly(chainRelations(o), concs)), s);
  }
  throw new Error(`unparsed question: ${s}`);
}

// ───────────────────────────── the questions ─────────────────────────────
function draw() {
  seed(2027);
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
      for (const [d] of gen.LEVELS[name]) {
        // a framing that names its own difficulties is not forced outside them
        if (name === 'singleChain' && d === 3 && f !== 'conclusions') continue;
        let q = null;
        for (let t = 0; t < 80 && !q; t++) q = gen.GENERATORS[name](d, f);
        if (q) out.push(q);
      }
      assert.ok(out.length, `${name}/${f}`);
    }
  }
  return out;
}
const FRESH = draw();
const view = (q) => ({
  stem: q.stem,
  options: q.options.map((o) => o.text),
  keyed: q.options.find((o) => o.oid === q.correct_option_id).text.en,
  steps: q.solution.steps,
  pattern: q.pattern,
  difficulty: q.difficulty,
  time: q.expected_time_sec,
  shortcut: q.solution.shortcut,
  traps: q.solution.traps ?? [],
});
const FILE = set.questions.map((q) => view(toQuestion(set, q)));
const unbreak = (s) => s.replace(/ {2}\n/g, '\n');
for (const q of FILE) q.stem = { en: unbreak(q.stem.en), bn: unbreak(q.stem.bn) };
const ALL = [...FILE, ...FRESH.map(view)];

test('the exported set is complete and loads', () => {
  assert.equal(set.questions.length, 180);
  assert.deepEqual(checkSet(set, 'inequality'), []);
  assert.ok(FRESH.length >= 400, `got ${FRESH.length}`);
});

test('every keyed answer is re-derived from the question text and is the only matching option', () => {
  for (const q of ALL) {
    const texts = q.options.map((o) => o.en);
    assert.equal(solve(q.stem.en, texts), q.keyed, `${q.stem.en}\n${texts}`);
  }
});

test('the Bengali question says the same as the English one', () => {
  const relations = (s) => (s.match(/[A-Z] (?:(?:>|≥|=|≤|<|[@#%&©]|\?|\(\d\)) [A-Z] ?)+/g) ?? []).map((x) => x.trim()).filter((x) => !/^[A-Z] [@#%&©] [A-Z]$/.test(x) || /\n/.test(x));
  for (const q of ALL) {
    assert.deepEqual(relations(q.stem.bn), relations(q.stem.en), q.stem.en);
    assert.deepEqual((q.stem.bn.match(/\d+/g) ?? []).sort(), (q.stem.en.match(/\d+/g) ?? []).sort(), q.stem.bn);
    const list = (s) => (s.match(/^(?:I{1,3}\. |[A-Z] [@#%&©] ).*$/gm) ?? []).length;
    assert.equal(list(q.stem.bn), list(q.stem.en), q.stem.bn);
    for (const line of q.stem.en.split('\n').filter((l) => / means /.test(l))) {
      const sym = line.slice(0, 5);
      const bn = q.stem.bn.split('\n').find((l) => l.startsWith(sym));
      assert.ok(bn, line);
      const sign = /means [A-Z] (>|≥|=|≤|<) /.exec(line);
      if (sign) assert.ok(bn.includes(` ${sign[1]} `), bn);
      else {
        assert.equal(/neither/.test(line), /ছোটোও নয়|বড়োও নয়/.test(bn), bn);
        assert.equal(/ or equal/.test(line), /অথবা সমান/.test(bn), bn);
        if (/is not (greater|smaller)/.test(line)) assert.ok(bn.endsWith(/not greater/.test(line) ? 'বড়ো নয়।' : 'ছোটো নয়।'), bn);
        else if (/is greater/.test(line)) assert.ok(/বড়ো/.test(bn), bn);
        else if (/is smaller/.test(line)) assert.ok(/ছোটো/.test(bn), bn);
      }
    }
  }
});

test('the explanations state only what really follows', () => {
  let checkedClaims = 0;
  for (const q of ALL) {
    const { relations } = /\n(Statements|Statement):\n/.test(q.stem.en) ? parse(q.stem.en) : {};
    if (!relations) continue;
    const g = closure(relations);
    for (const step of q.steps) {
      const m = new RegExp(`so ([A-Z] ${SIGN} [A-Z]) (is true|is not certain|cannot be true)\\.`).exec(step.en);
      if (!m) continue;
      const c = relation(m[1]);
      if (m[3] === 'is true') assert.ok(sure(g, c), step.en);
      else if (m[3] === 'is not certain') assert.ok(!sure(g, c), step.en);
      else assert.ok(possible(g, c.a, c.b).every((p) => !ALLOWS[c.op].includes(p)), step.en);
      checkedClaims += 1;
    }
  }
  assert.ok(checkedClaims > 500);
});

test('the solver agrees with hand-checked answers', () => {
  const four = ['Both the conclusions I and II are true', 'Only conclusion I is true', 'Only conclusion II is true', 'Neither conclusion I nor II is true'];
  const q = (st, c1, c2) => `x\n\nStatements:\n${st}\nConclusions:\nI. ${c1}\nII. ${c2}`;
  assert.equal(solve(q('A > D, B < C, C > E and D > E', 'A > E', 'E < B'), four), 'Only conclusion I is true');
  assert.equal(solve(q('P > Q and Q = R', 'P > R', 'R < P'), four), 'Both the conclusions I and II are true');
  assert.equal(solve(q('P > Q and R > Q', 'P > R', 'P < R'), four), 'Neither conclusion I nor II is true');
  const either = [four[0], four[1], four[3], 'Either conclusion I or conclusion II is true'];
  assert.equal(solve(q('P ≥ R and R = Q', 'P > Q', 'P = Q'), either), either[3]);
  assert.throws(() => solve(q('P ≥ R and R = Q', 'P > Q', 'P = Q'), four), /without an "either" option/);
  assert.throws(() => solve(q('P > Q and Q > R', 'P ≥ R', 'R > P'), four), /weaker-than-possible/);
});

test('4 options, distinct in both languages; clean languages; nothing Markdown would swallow', () => {
  for (const q of ALL) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.en)).size, 4, q.stem.en);
    assert.equal(new Set(q.options.map((o) => o.bn)).size, 4, q.stem.en);
    assert.ok(BN.test(q.stem.bn) && !BN.test(q.stem.en), q.stem.bn);
    for (const s of q.steps) assert.ok(!BN.test(s.en) && BN.test(s.bn), `${s.en} / ${s.bn}`);
    for (const t of q.traps) assert.ok(!BN.test(t.note.en) && BN.test(t.note.bn));
    assert.ok(!BN.test(q.shortcut.en) && BN.test(q.shortcut.bn));
    assert.ok(q.steps.length >= 2 && q.steps.length <= 5, q.stem.en);
    assert.ok(q.time >= 30 && q.time <= 90);
    const texts = [q.stem, ...q.options, ...q.steps].flatMap((t) => [t.en, t.bn]);
    for (const s of texts) {
      assert.ok(!/\$|\*|undefined|NaN|null/.test(s), s);
      // a line starting with a sign would turn into a quote, list or heading
      for (const line of s.split('\n')) assert.ok(!/^\s*([>#=+-]|\d+[.)]\s)/.test(line), s);
      assert.ok(!/<[A-Za-z!\/?]/.test(s), `"<" must be followed by a space: ${s}`);
    }
  }
});

test('patterns, difficulties and the place of the key', () => {
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  assert.deepEqual(new Set(FILE.map((q) => q.pattern)), keys);
  for (const q of ALL) {
    assert.ok(keys.has(q.pattern), q.pattern);
    if (q.pattern !== 'either_or') assert.ok(!q.options.some((o) => /\beither\b/i.test(o.en)), q.stem.en);
  }
  const share = [1, 2, 3, 4, 5].map((d) => FILE.filter((q) => q.difficulty === d).length / FILE.length);
  [0.15, 0.25, 0.30, 0.20, 0.10].forEach((want, i) => assert.ok(Math.abs(share[i] - want) <= 0.06, `difficulty ${i + 1}: ${share[i]}`));
  for (const key of keys) {
    const places = new Set(FILE.filter((q) => q.pattern === key).map((q) => q.options.findIndex((o) => o.en === q.keyed)));
    assert.ok(places.size >= 3, `${key}: the key sits in too few places`);
  }
  const either = FILE.filter((q) => q.pattern === 'either_or');
  const isEither = either.filter((q) => /\beither\b/i.test(q.keyed)).length;
  assert.ok(isEither > either.length * 0.3 && isEither < either.length * 0.75, `either is right ${isEither} of ${either.length}`);
});

const FOUR = ['Both the conclusions I and II are true', 'Only conclusion I is true', 'Only conclusion II is true', 'Neither conclusion I nor II is true'];
const EITHER = 'Either conclusion I or conclusion II is true';
const EIGHT = ['All the conclusions I, II and III are true', 'Only conclusion I is true', 'Only conclusion II is true', 'Only conclusion III is true',
  'Only conclusions I and II are true', 'Only conclusions I and III are true', 'Only conclusions II and III are true', 'None of the conclusions is true'];
const SIGNS = Object.keys(ALLOWS).map((x) => `Sign ${x}`);
/** The standard options of a written-out question. */
const standard = (s, either) => (/\nIII\. /.test(s) ? EIGHT : /\nConclusions:/.test(s) ? [...FOUR, ...(either ? [EITHER] : [])] : SIGNS);

test('the solved examples and "your turn" questions of the pattern guide', () => {
  for (const p of patternsDoc.patterns) {
    for (const e of p.examples ?? [p.example]) {
      assert.ok(!/[^\n ]\n[^\n]/.test(e.question.en), 'hard line breaks');
      assert.equal(solve(unbreak(e.question.en), standard(e.question.en, p.key === 'either_or')), e.answer.en, `${p.key}: ${e.question.en}`);
    }
    const texts = p.tryIt.options.map((o) => o.en);
    assert.equal(solve(unbreak(p.tryIt.question.en), texts), texts[p.tryIt.correct], p.key);
  }
});

test('every worked example and the practice question of the lesson', () => {
  const list = [...lesson.levels.flatMap((l) => l.examples), lesson.practice];
  for (const e of list) {
    const q = e.question.en;
    let m;
    if ((m = /^Statements: (.+)\. Is (.+) definitely true\?$/.exec(q))) {
      const relations = m[1].split(/, | and /).map(relation);
      assert.equal(e.answer.en.startsWith('Yes'), sure(closure(relations), relation(m[2])), q);
    } else if ((m = /^Statement: (.+)\. What is the relation between ([A-Z]) and ([A-Z])\?$/.exec(q))) {
      const g = closure(chainRelations(m[1]));
      const p = possible(g, m[2], m[3]).join('');
      const sign = { '>': '>', '=': '=', '<': '<', '>=': '≥', '<=': '≤' }[p];
      assert.equal(e.answer.en, sign ? `${m[2]} ${sign} ${m[3]}` : 'No definite relation', q);
    } else {
      assert.equal(solve(q, standard(q, /^Either/.test(e.answer.en))), e.answer.en, q);
    }
  }
});
