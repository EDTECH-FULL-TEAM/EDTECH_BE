'use strict';

/**
 * Reasoning: Inequality (অসমতা). Office Executive, Clerkship and police exams.
 *
 * Six question types, one per pattern in db/patterns/reasoning/inequality.js:
 *   two_conclusions    statements + two conclusions                          (d1-4)
 *   single_chain       one combined chain: two conclusions, "which is true",
 *                      "which is not true"                                   (d1-3)
 *   three_conclusions  statements + three conclusions                        (d3-5)
 *   either_or          complementary pairs; the only pattern that offers
 *                      "either I or II"                                      (d2-5)
 *   coded_symbols      @ # % & © stand for > ≥ = ≤ <                         (d2-5)
 *   missing_sign       which sign / signs / expression makes a conclusion
 *                      definitely true                                       (d1-5)
 *
 * Every key is computed by trying every possible ranking of the letters (ties
 * allowed) that satisfies the statements. Rejected (null, the runner retries):
 *   - a conclusion that is true but weaker than what follows (A ≥ C when A > C);
 *   - two conclusions of which one must be true, although neither alone is,
 *     in any question that does not offer "either ... or".
 */

const { ri, pick, shuffle, rand, T, build } = require('../common');

const TOPIC = 'inequality';
const OPS = ['>', '≥', '=', '≤', '<'];
const FLIP = { '>': '<', '<': '>', '≥': '≤', '≤': '≥', '=': '=' };
const ROMAN = ['I', 'II', 'III'];

// ───────────────────────────── solver (exported) ─────────────────────────────
const weakCache = new Map();
/** Every ranking of n items with ties: arrays of levels, a higher number is a greater value. */
function weakOrders(n) {
  if (weakCache.has(n)) return weakCache.get(n);
  let list = [[]];
  for (let i = 0; i < n; i++) {
    const next = [];
    for (const r of list) {
      const levels = r.length ? Math.max(...r) + 1 : 0;
      for (let k = 0; k < levels; k++) next.push([...r, k]);
      for (let k = 0; k <= levels; k++) next.push([...r.map((v) => (v >= k ? v + 1 : v)), k]);
    }
    list = next;
  }
  weakCache.set(n, list);
  return list;
}
const holds = (x, op, y) => (op === '>' ? x > y : op === '<' ? x < y : op === '≥' ? x >= y : op === '≤' ? x <= y : x === y);

/** Statements and conclusions are { a, op, b }. Returns the rankings that satisfy all statements. */
function solver(statements) {
  const letters = [...new Set(statements.flatMap((s) => [s.a, s.b]))];
  const at = Object.fromEntries(letters.map((l, i) => [l, i]));
  const eqs = statements.map((s) => [at[s.a], s.op, at[s.b]]);
  const models = weakOrders(letters.length).filter((r) => eqs.every(([a, op, b]) => holds(r[a], op, r[b])));
  const test = (r, c) => holds(r[at[c.a]], c.op, r[at[c.b]]);
  const sure = (c) => models.every((r) => test(r, c));
  /** 'true' = definitely true and as strong as possible; 'weak' = true but a stronger sign also follows. */
  const kind = (c) => {
    if (!sure(c)) return 'false';
    if (c.op === '≥' && (sure({ ...c, op: '>' }) || sure({ ...c, op: '=' }))) return 'weak';
    if (c.op === '≤' && (sure({ ...c, op: '<' }) || sure({ ...c, op: '=' }))) return 'weak';
    return 'true';
  };
  const oneOf = (c, d) => models.every((r) => test(r, c) || test(r, d));
  const never = (c, d) => models.every((r) => !(test(r, c) && test(r, d)));
  return { letters, models, sure, kind, oneOf, never };
}
/** Is there a pair of not-true conclusions of which one must be true? */
function hiddenEither(S, concs) {
  for (let i = 0; i < concs.length; i++) {
    for (let j = i + 1; j < concs.length; j++) {
      if (!S.sure(concs[i]) && !S.sure(concs[j]) && S.oneOf(concs[i], concs[j])) return true;
    }
  }
  return false;
}

// ───────────────────────────── statements ─────────────────────────────
const LETTER_SETS = ['ABCDEFG', 'PQRSTUV', 'KLMNOPQ', 'MNPQRST', 'DEFGHJK', 'EFGHJKL', 'RSTUVWX', 'GHJKLMN', 'BCDFGHJ', 'UVWXYZT'];
const lettersFor = (n) => shuffle(pick(LETTER_SETS).split('')).slice(0, n);

const txt = (s) => `${s.a} ${s.op} ${s.b}`;
const mirror = (s) => ({ a: s.b, op: FLIP[s.op], b: s.a });
const samePair = (x, y) => (x.a === y.a && x.b === y.b) || (x.a === y.b && x.b === y.a);

/** A downward sign for difficulty d. */
function downSign(d) {
  if (d === 1) return pick(['>', '>', '>', '>', '=']);
  if (d === 2) return pick(['>', '>', '≥', '≥', '=']);
  return pick(['>', '>', '≥', '≥', '≥', '=', '=']);
}
/**
 * A connected tree of statements over `letters` (so they can never contradict each
 * other). `path` = one single chain, in chain order.
 */
function tree(letters, d, path = false) {
  const out = [];
  for (let i = 1; i < letters.length; i++) {
    const parent = path || rand() < 0.65 ? letters[i - 1] : letters[ri(0, i - 1)];
    let op = downSign(d);
    if (rand() < (path ? 0.22 : 0.18)) op = FLIP[op];
    out.push({ a: parent, op, b: letters[i] });
  }
  return out;
}
/** How statements are printed: each one may be turned round, and the order is mixed. */
const printed = (tr) => shuffle(tr.map((s) => (rand() < 0.4 ? mirror(s) : s)));

/** The statements on the way from `from` to `to`, each written left to right. */
function pathBetween(tr, from, to) {
  const walk = (x, seen) => {
    if (x === to) return [];
    for (const s of tr) {
      for (const e of [s, mirror(s)]) {
        if (e.a !== x || seen.has(e.b)) continue;
        const rest = walk(e.b, new Set([...seen, e.b]));
        if (rest) return [e, ...rest];
      }
    }
    return null;
  };
  return walk(from, new Set([from]));
}
const chainText = (p) => p[0].a + p.map((s) => ` ${s.op} ${s.b}`).join('');

/** The path explanation for one conclusion. */
function explain(tr, c, label, isTrue) {
  const p = pathBetween(tr, c.a, c.b);
  const chain = chainText(p);
  const ops = p.map((s) => s.op);
  const down = ops.some((o) => o === '>' || o === '≥');
  const up = ops.some((o) => o === '<' || o === '≤');
  const headEn = `${label} Path from ${c.a} to ${c.b}: ${chain}.`;
  const headBn = `${label} ${c.a} থেকে ${c.b} পর্যন্ত পথ: ${chain}।`;
  if (down && up) {
    return T(`${headEn} The signs open in opposite directions, so ${c.a} and ${c.b} cannot be compared: ${txt(c)} is not certain.`,
      `${headBn} চিহ্নগুলি উল্টো দিকে মুখ করে আছে, তাই ${c.a} আর ${c.b}-এর তুলনা করা যায় না: ${txt(c)} নিশ্চিত নয়।`);
  }
  const best = ops.includes('>') ? '>' : ops.includes('<') ? '<' : ops.includes('≥') ? '≥' : ops.includes('≤') ? '≤' : '=';
  const got = `${c.a} ${best} ${c.b}`;
  const against = { '>': '<≤=', '<': '>≥=', '=': '><' }[best]?.includes(c.op);
  if (!isTrue && against) {
    return T(`${headEn} This gives ${got}, so ${txt(c)} cannot be true.`, `${headBn} এখান থেকে পাই ${got}, তাই ${txt(c)} সত্য হতেই পারে না।`);
  }
  return isTrue
    ? T(`${headEn} This gives ${got}, so ${txt(c)} is true.`, `${headBn} এখান থেকে পাই ${got}, তাই ${txt(c)} সত্য।`)
    : T(`${headEn} This gives only ${got}, so ${txt(c)} is not certain.`, `${headBn} এখান থেকে পাই শুধু ${got}, তাই ${txt(c)} নিশ্চিত নয়।`);
}

// ───────────────────────────── conclusions ─────────────────────────────
function candidates(S, printedSt, d) {
  const pool = [];
  for (const a of S.letters) {
    for (const b of S.letters) {
      if (a === b) continue;
      const stated = printedSt.some((s) => samePair(s, { a, b }));
      if (stated && d > 1) continue;
      for (const op of OPS) {
        const c = { a, op, b };
        // a conclusion never just repeats a statement
        if (printedSt.some((s) => txt(s) === txt(c) || txt(mirror(s)) === txt(c))) continue;
        const k = S.kind(c);
        if (k !== 'weak') pool.push({ ...c, k, stated });
      }
    }
  }
  return pool;
}
/** One conclusion of the wanted truth, on a pair of letters not used yet. */
function takeConclusion(S, tr, pool, want, used, d) {
  let list = pool.filter((c) => c.k === (want ? 'true' : 'false') && !used.some((u) => samePair(u, c)));
  if (!list.length) return null;
  const long = list.filter((c) => pathBetween(tr, c.a, c.b).length >= (d >= 4 ? 3 : 2));
  if (long.length && rand() < 0.85) list = long;
  if (want) {
    // "=" conclusions are few but tempting: do not let them crowd out, do not lose them
    const ineq = list.filter((c) => c.op !== '=');
    if (ineq.length && rand() < 0.85) list = ineq;
  } else {
    // a believable mistake: the sign is almost right, or the path only looks continuous
    const near = list.filter((c) => (c.op === '>' && S.sure({ ...c, op: '≥' })) || (c.op === '<' && S.sure({ ...c, op: '≤' }))
      || (!S.sure({ ...c, op: '≥' }) && !S.sure({ ...c, op: '≤' })));
    if (near.length && rand() < 0.7) list = near;
    else list = list.filter((c) => c.op !== '=').length ? list.filter((c) => c.op !== '=') : list;
  }
  return pick(list);
}
function takeConclusions(S, tr, st, truth, d) {
  const pool = candidates(S, st, d);
  const used = [];
  for (const want of truth) {
    const c = takeConclusion(S, tr, pool, want, used, d);
    if (!c) return null;
    used.push(c);
  }
  return used.map(({ a, op, b }) => ({ a, op, b }));
}

// ───────────────────────────── option texts ─────────────────────────────
const TWO_OPTS = {
  '11': T('Both the conclusions I and II are true', 'সিদ্ধান্ত I ও II দুটিই সত্য'),
  '10': T('Only conclusion I is true', 'শুধু সিদ্ধান্ত I সত্য'),
  '01': T('Only conclusion II is true', 'শুধু সিদ্ধান্ত II সত্য'),
  '00': T('Neither conclusion I nor II is true', 'সিদ্ধান্ত I বা II কোনোটিই সত্য নয়'),
  either: T('Either conclusion I or conclusion II is true', 'হয় সিদ্ধান্ত I, নয় সিদ্ধান্ত II সত্য'),
};
const THREE_OPTS = {
  '111': T('All the conclusions I, II and III are true', 'সিদ্ধান্ত I, II ও III সবগুলিই সত্য'),
  '100': T('Only conclusion I is true', 'শুধু সিদ্ধান্ত I সত্য'),
  '010': T('Only conclusion II is true', 'শুধু সিদ্ধান্ত II সত্য'),
  '001': T('Only conclusion III is true', 'শুধু সিদ্ধান্ত III সত্য'),
  '110': T('Only conclusions I and II are true', 'শুধু সিদ্ধান্ত I ও II সত্য'),
  '101': T('Only conclusions I and III are true', 'শুধু সিদ্ধান্ত I ও III সত্য'),
  '011': T('Only conclusions II and III are true', 'শুধু সিদ্ধান্ত II ও III সত্য'),
  '000': T('None of the conclusions is true', 'কোনো সিদ্ধান্তই সত্য নয়'),
};
const MIXED_OPTS = {
  eitherAnd3: T('Either conclusion I or II, and also conclusion III, are true', 'হয় সিদ্ধান্ত I নয় II সত্য, এবং সিদ্ধান্ত III-ও সত্য'),
  either: T('Only either conclusion I or II is true', 'শুধু সিদ্ধান্ত I বা II-এর যে কোনো একটি সত্য'),
  only3: THREE_OPTS['001'],
  none: THREE_OPTS['000'],
  '101': THREE_OPTS['101'],
  '011': THREE_OPTS['011'],
  '111': THREE_OPTS['111'],
};

/** Wrong options nearest to the right one (a mistake in one conclusion) come first. */
function vectorOptions(table, key, traps) {
  const dist = (k) => [...k].filter((ch, i) => ch !== key[i]).length;
  const others = shuffle(Object.keys(table).filter((k) => k !== key && k !== 'either')).sort((x, y) => dist(x) - dist(y));
  const wrong = others.slice(0, 3).map((k) => {
    const i = [...k].findIndex((ch, j) => ch !== key[j]);
    const trap = traps?.[i];
    return trap ? { ...table[k], trap } : table[k];
  });
  return { correct: table[key], wrong };
}
function conclusionTraps(concs, truth) {
  return concs.map((c, i) => (truth[i]
    ? T(`Conclusion ${ROMAN[i]} (${txt(c)}) does follow; join the statements again.`, `সিদ্ধান্ত ${ROMAN[i]} (${txt(c)}) কিন্তু বেরিয়ে আসে; বিবৃতিগুলি আবার জুড়ে দেখো।`)
    : T(`Conclusion ${ROMAN[i]} (${txt(c)}) is possible in some cases, but it is not certain.`, `সিদ্ধান্ত ${ROMAN[i]} (${txt(c)}) কোনো কোনো ক্ষেত্রে হতে পারে, কিন্তু নিশ্চিত নয়।`)));
}

// ───────────────────────────── question texts ─────────────────────────────
const INTROS = [
  T('Read the given statements and conclusions carefully and decide which of the conclusions is/are definitely true from the given statements.',
    'দেওয়া বিবৃতি ও সিদ্ধান্তগুলি মন দিয়ে পড়ো এবং ঠিক করো, বিবৃতি অনুযায়ী কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য।'),
  T('In the question below, some statements are followed by conclusions. Taking the statements to be true, find which conclusion is/are definitely true.',
    'নীচের প্রশ্নে কয়েকটি বিবৃতির পরে সিদ্ধান্ত দেওয়া আছে। বিবৃতিগুলি সত্য ধরে নিয়ে বের করো কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য।'),
  T('Assume that the statements are true. Which of the conclusions definitely follow/follows?',
    'বিবৃতিগুলি সত্য বলে ধরে নাও। কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে বেরিয়ে আসে?'),
  T('Study the statements and then choose the correct option about the conclusions.',
    'বিবৃতিগুলি ভালো করে দেখে সিদ্ধান্তগুলি সম্পর্কে ঠিক বিকল্পটি বেছে নাও।'),
];
const stList = (st) => (st.length === 1
  ? T(st[0], st[0])
  : T(`${st.slice(0, -1).join(', ')} and ${st.at(-1)}`, `${st.slice(0, -1).join(', ')} এবং ${st.at(-1)}`));
const concLines = (list) => list.map((c, i) => `${ROMAN[i]}. ${c}`).join('\n');

function stemOf(intro, statements, concs) {
  const s = stList(statements);
  const cl = concLines(concs);
  return T(`${intro.en}\n\nStatements:\n${s.en}\nConclusions:\n${cl}`, `${intro.bn}\n\nবিবৃতি:\n${s.bn}\nসিদ্ধান্ত:\n${cl}`);
}
const TIME = { 1: 30, 2: 40, 3: 55, 4: 70, 5: 90 };
const make = (pattern, tags, d, stem, opts, steps, shortcut) => build({
  topic: TOPIC, subtopic: pattern, pattern, tags: ['inequality', ...tags], difficulty: d, time: TIME[d], stem, ...opts, steps, shortcut,
});

const SHORT_PATH = T('Follow the path between the two letters. All signs must face the same way; one ">" or "<" on the path makes the result strict.',
  'দুটি অক্ষরের মাঝের পথ ধরে যাও। সব চিহ্ন একই দিকে মুখ করে থাকতে হবে; পথে একটি ">" বা "<" থাকলেই ফল কড়া (strict) হয়।');
const SHORT_EITHER = T('Neither alone, same two letters, and together they cover every case: then the answer is "either I or II".',
  'আলাদা করে কোনোটিই নিশ্চিত নয়, দুটিতে একই দুই অক্ষর, আর দুটি মিলে সব সম্ভাবনা ঢেকে দেয়: তখন উত্তর "হয় I নয় II"।');
const lastStep = (opt) => T(`So the answer is: ${opt.en}.`, `তাই উত্তর: ${opt.bn}।`);

const SIZE = { 1: [4, 4], 2: [4, 5], 3: [5, 5], 4: [6, 6], 5: [6, 7] };
const weighted = (table) => {
  let x = rand() * table.reduce((s, [, w]) => s + w, 0);
  for (const [v, w] of table) { x -= w; if (x <= 0) return v; }
  return table.at(-1)[0];
};
const bools = (n) => Array.from({ length: n }, () => rand() < 0.5);
const keyOf = (truth) => truth.map((v) => (v ? '1' : '0')).join('');

/** Statements + conclusions with the wanted truth values and no hidden either-or. */
function puzzle(d, truth, { path = false, n } = {}) {
  for (let i = 0; i < 25; i++) {
    const tr = tree(lettersFor(n ?? ri(...SIZE[d])), d, path);
    const st = path ? tr : printed(tr);
    const S = solver(st);
    const concs = takeConclusions(S, tr, st, truth, d);
    if (!concs || hiddenEither(S, concs)) continue;
    return { tr, st, S, concs };
  }
  return null;
}
const checked = (S, concs) => concs.map((c) => S.sure(c));

// ───────────────────────────── 1. two_conclusions ─────────────────────────────
const TWO_FRAMINGS = INTROS.map((_, i) => i);
function twoConclusions(d = 2, framing = pick(TWO_FRAMINGS)) {
  const p = puzzle(d, bools(2));
  if (!p) return null;
  const truth = checked(p.S, p.concs);
  const opts = vectorOptions(TWO_OPTS, keyOf(truth), conclusionTraps(p.concs, truth));
  const steps = [...p.concs.map((c, i) => explain(p.tr, c, `${ROMAN[i]}.`, truth[i])), lastStep(opts.correct)];
  return make('two_conclusions', ['two_conclusions'], d, stemOf(INTROS[framing], p.st.map(txt), p.concs.map(txt)), opts, steps, SHORT_PATH);
}

// ───────────────────────────── 2. single_chain ─────────────────────────────
const CHAIN_FRAMINGS = ['conclusions', 'which_true', 'which_not'];
const CHAIN_INTROS = {
  conclusions: [
    T('A combined statement is given, followed by two conclusions. Find which conclusion is/are definitely true.', 'একটি জোড়া বিবৃতি (combined statement) ও তার পরে দুটি সিদ্ধান্ত দেওয়া আছে। কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য?'),
    T('Look at the chain below and decide which of the conclusions is/are definitely true.', 'নীচের শৃঙ্খলটি (chain) দেখে ঠিক করো কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য।'),
  ],
  which_true: [
    T('If the expression given below is true, which of the following is definitely true?', 'নীচের রাশিটি (expression) সত্য হলে, বিকল্পগুলির কোনটি নিশ্চিতভাবে সত্য?'),
    T('Read the chain and choose the relation that is definitely true.', 'শৃঙ্খলটি পড়ে সেই সম্পর্কটি বেছে নাও যা নিশ্চিতভাবে সত্য।'),
  ],
  which_not: [
    T('If the expression given below is true, which of the following is NOT definitely true?', 'নীচের রাশিটি (expression) সত্য হলে, বিকল্পগুলির কোনটি নিশ্চিতভাবে সত্য নয়?'),
    T('Three of the relations in the options follow from the chain. Which one does not definitely follow?', 'বিকল্পের তিনটি সম্পর্ক শৃঙ্খল থেকে বেরিয়ে আসে। কোনটি নিশ্চিতভাবে বেরিয়ে আসে না?'),
  ],
};
function singleChain(d = 2, framing = pick(CHAIN_FRAMINGS)) {
  const intro = pick(CHAIN_INTROS[framing]);
  const n = { 1: pick([4, 5]), 2: pick([5, 5, 6]), 3: pick([6, 7]) }[d];
  if (framing === 'conclusions') {
    const p = puzzle(d, bools(2), { path: true, n });
    if (!p) return null;
    const truth = checked(p.S, p.concs);
    const opts = vectorOptions(TWO_OPTS, keyOf(truth), conclusionTraps(p.concs, truth));
    const ch = chainText(p.tr);
    const cl = concLines(p.concs.map(txt));
    const stem = T(`${intro.en}\n\nStatement:\n${ch}\nConclusions:\n${cl}`, `${intro.bn}\n\nবিবৃতি:\n${ch}\nসিদ্ধান্ত:\n${cl}`);
    const steps = [...p.concs.map((c, i) => explain(p.tr, c, `${ROMAN[i]}.`, truth[i])), lastStep(opts.correct)];
    return make('single_chain', ['chain', framing], d, stem, opts, steps, SHORT_PATH);
  }
  const tr = tree(lettersFor(n), d, true);
  const S = solver(tr);
  const pool = candidates(S, tr, d);
  const wantCorrect = framing === 'which_true';
  const used = [];
  const correct = takeConclusion(S, tr, pool, wantCorrect, used, d);
  if (!correct) return null;
  used.push(correct);
  const wrong = [];
  for (let i = 0; i < 3; i++) {
    const c = takeConclusion(S, tr, pool, !wantCorrect, used, d);
    if (!c) return null;
    used.push(c);
    wrong.push(c);
  }
  const opt = (c) => T(txt(c), txt(c));
  const trapOf = (c) => (wantCorrect
    ? T(`The path between ${c.a} and ${c.b} does not make ${txt(c)} certain.`, `${c.a} আর ${c.b}-এর মাঝের পথ থেকে ${txt(c)} নিশ্চিত হয় না।`)
    : T(`${txt(c)} does follow from the chain, so it is not the answer.`, `${txt(c)} শৃঙ্খল থেকে বেরিয়ে আসে, তাই এটি উত্তর নয়।`));
  const opts = { correct: opt(correct), wrong: wrong.map((c) => ({ ...opt(c), trap: trapOf(c) })) };
  const ch = chainText(tr);
  const stem = T(`${intro.en}\n\nExpression: ${ch}`, `${intro.bn}\n\nরাশি: ${ch}`);
  const steps = wantCorrect
    ? [explain(tr, correct, 'Right option.', true), explain(tr, wrong[0], 'Check another.', false), lastStep(opts.correct)]
    : [explain(tr, correct, 'Right option.', false), explain(tr, wrong[0], 'Check another.', true), lastStep(opts.correct)];
  // the labels are words, so give them in Bengali too
  steps[0] = T(steps[0].en, steps[0].bn.replace('Right option.', 'ঠিক বিকল্প।'));
  steps[1] = T(steps[1].en, steps[1].bn.replace('Check another.', 'আর একটি বিকল্প।'));
  return make('single_chain', ['chain', framing], d, stem, opts, steps, SHORT_PATH);
}

// ───────────────────────────── 3. three_conclusions ─────────────────────────────
function threeConclusions(d = 3, framing = pick(TWO_FRAMINGS)) {
  const p = puzzle(d, bools(3), { n: d === 5 ? 7 : d === 4 ? 6 : 5 });
  if (!p) return null;
  const truth = checked(p.S, p.concs);
  const opts = vectorOptions(THREE_OPTS, keyOf(truth), conclusionTraps(p.concs, truth));
  const steps = [...p.concs.map((c, i) => explain(p.tr, c, `${ROMAN[i]}.`, truth[i])), lastStep(opts.correct)];
  return make('three_conclusions', ['three_conclusions'], d, stemOf(INTROS[framing], p.st.map(txt), p.concs.map(txt)), opts, steps, SHORT_PATH);
}

// ───────────────────────────── 4. either_or ─────────────────────────────
const EITHER_TARGETS = [['either', 52], ['10', 10], ['01', 10], ['00', 18], ['11', 10]];

/** Pairs of conclusions on the same two letters that look like an either-or. */
function pairOfKind(S, st, tr, target) {
  const list = [];
  for (const a of S.letters) {
    for (const b of S.letters) {
      if (a === b || st.some((s) => samePair(s, { a, b })) || pathBetween(tr, a, b).length < 2) continue;
      for (const [o1, o2] of [['>', '='], ['<', '='], ['>', '≤'], ['<', '≥'], ['≥', '<'], ['≤', '>'], ['>', '<'], ['=', '>'], ['=', '<']]) {
        const c = { a, op: o1, b };
        const e = { a, op: o2, b };
        const k1 = S.kind(c);
        const k2 = S.kind(e);
        if (k1 === 'weak' || k2 === 'weak') continue;
        let got = null;
        if (k1 === 'false' && k2 === 'false') got = !S.oneOf(c, e) ? '00' : S.never(c, e) ? 'either' : null;
        else if (k1 === 'true' && k2 === 'false') got = '10';
        else if (k1 === 'false' && k2 === 'true') got = '01';
        if (got === target) list.push([c, e]);
      }
    }
  }
  return list.length ? pick(list) : null;
}
/** Why the two conclusions on one pair of letters can or cannot be an either-or. */
function eitherStep(S, c, e) {
  const i = S.letters.indexOf(c.a);
  const j = S.letters.indexOf(c.b);
  const cases = ['>', '=', '<'].filter((op) => S.models.some((r) => holds(r[i], op, r[j]))).map((op) => `${c.a} ${op} ${c.b}`).join(', ');
  const head = T(`For ${c.a} and ${c.b} the possible cases are: ${cases}.`, `${c.a} আর ${c.b}-এর সম্ভাব্য অবস্থা: ${cases}।`);
  return S.oneOf(c, e)
    ? T(`${head.en} Every case fits I or II, and no case fits both, so exactly one of them must be true.`, `${head.bn} প্রতিটি অবস্থায় I অথবা II খাটে, আর কোনো অবস্থায় দুটি একসঙ্গে খাটে না, তাই ঠিক একটি সত্য হবেই।`)
    : T(`${head.en} At least one case fits neither I nor II, so we cannot say "either".`, `${head.bn} অন্তত একটি অবস্থায় I বা II কোনোটিই খাটে না, তাই "হয় এটি নয় ওটি" বলা যায় না।`);
}
const EITHER_FRAMINGS = ['pair', 'pair', 'with_third'];
function eitherOr(d = 3, framing = pick(EITHER_FRAMINGS), target) {
  const three = framing === 'with_third' && d >= 4;
  const want = target ?? (three ? weighted([['eitherAnd3', 45], ['either', 25], ['only3', 18], ['none', 12]]) : weighted(EITHER_TARGETS));
  const pairTarget = three ? { eitherAnd3: 'either', either: 'either', only3: '00', none: '00' }[want] : want;
  for (let i = 0; i < 30; i++) {
    const tr = tree(lettersFor(d >= 5 ? pick([6, 7]) : d === 4 ? 6 : d === 3 ? 5 : 4), d);
    const st = printed(tr);
    const S = solver(st);
    let concs;
    if (pairTarget === '11') {
      concs = takeConclusions(S, tr, st, [true, true], d);
    } else {
      concs = pairOfKind(S, st, tr, pairTarget);
    }
    if (!concs) continue;
    if (three) {
      const c3 = takeConclusion(S, tr, candidates(S, st, d), want === 'eitherAnd3' || want === 'only3', [concs[0]], d);
      if (!c3) continue;
      concs = [concs[0], concs[1], { a: c3.a, op: c3.op, b: c3.b }];
      // the third conclusion must not form a second either-or with I or II
      if (!S.sure(concs[2]) && (S.oneOf(concs[0], concs[2]) || S.oneOf(concs[1], concs[2]))) continue;
    }
    const truth = checked(S, concs);
    let opts;
    let correctKey;
    if (three) {
      correctKey = { eitherAnd3: 'eitherAnd3', either: 'either', only3: 'only3', none: 'none' }[want];
      const others = shuffle(Object.keys(MIXED_OPTS).filter((k) => k !== correctKey));
      // keep the closest rival: the same answer with and without III
      const rival = { eitherAnd3: ['either', 'only3'], either: ['eitherAnd3', 'none'], only3: ['eitherAnd3', 'none'], none: ['either', 'only3'] }[correctKey];
      const wrong = [...rival, ...others.filter((k) => !rival.includes(k))].slice(0, 3);
      opts = { correct: MIXED_OPTS[correctKey], wrong: wrong.map((k) => MIXED_OPTS[k]) };
    } else {
      correctKey = want;
      const rest = shuffle(['11', '10', '01', '00'].filter((k) => k !== want));
      const wrong = want === 'either' ? ['00', ...rest.filter((k) => k !== '00')].slice(0, 3) : ['either', ...rest].slice(0, 3);
      opts = {
        correct: TWO_OPTS[want],
        wrong: wrong.map((k) => {
          if (want === 'either' && k === '00') return { ...TWO_OPTS[k], trap: T('Neither is certain alone, but one of the two must be true: that is an either-or case.', 'আলাদা করে কোনোটিই নিশ্চিত নয়, কিন্তু দুটির একটি সত্য হবেই: এটাই "হয় এটি নয় ওটি"।') };
          if (want === '00' && k === 'either') return { ...TWO_OPTS[k], trap: T('One case is left out by both conclusions, so "either" does not work.', 'একটি সম্ভাবনা দুটি সিদ্ধান্তেই বাদ পড়ে, তাই "হয় এটি নয় ওটি" খাটে না।') };
          if (k === 'either') return { ...TWO_OPTS[k], trap: T('"Either" is only possible when neither conclusion is certain by itself.', 'কোনো সিদ্ধান্তই আলাদা করে নিশ্চিত না হলে তবেই "হয় এটি নয় ওটি" হতে পারে।') };
          return TWO_OPTS[k];
        }),
      };
    }
    const steps = [];
    if (want === '11') {
      steps.push(...concs.map((c, j) => explain(tr, c, `${ROMAN[j]}.`, truth[j])));
    } else {
      // one path explains both conclusions of the pair
      const [c, e] = concs;
      const main = truth[1] ? e : c;
      steps.push(explain(tr, main, `${ROMAN[truth[1] ? 1 : 0]}.`, truth[0] || truth[1]));
      if (truth[0] || truth[1]) {
        const other = truth[1] ? c : e;
        steps.push(T(`${ROMAN[truth[1] ? 0 : 1]}. ${txt(other)} does not follow from the same path.`, `${ROMAN[truth[1] ? 0 : 1]}. একই পথ থেকে ${txt(other)} বেরিয়ে আসে না।`));
      } else {
        steps.push(T(`So neither I (${txt(c)}) nor II (${txt(e)}) is certain by itself.`, `তাই I (${txt(c)}) বা II (${txt(e)}), কোনোটিই একা নিশ্চিত নয়।`));
        steps.push(eitherStep(S, c, e));
      }
      if (three) steps.push(explain(tr, concs[2], 'III.', truth[2]));
    }
    steps.push(lastStep(opts.correct));
    return make('either_or', ['either_or', three ? 'with_third' : 'pair'], d, stemOf(pick(INTROS), st.map(txt), concs.map(txt)), opts, steps, SHORT_EITHER);
  }
  return null;
}

// ───────────────────────────── 5. coded_symbols ─────────────────────────────
const SYMBOLS = ['@', '#', '%', '&', '©'];
const MEANINGS = {
  signs: Object.fromEntries(OPS.map((op) => [op, (x, y) => T(`means ${x} ${op} ${y}`, `মানে ${x} ${op} ${y}`)])),
  words: {
    '>': (x, y) => T(`means ${x} is greater than ${y}`, `মানে ${x}, ${y}-এর চেয়ে বড়ো`),
    '≥': (x, y) => T(`means ${x} is greater than or equal to ${y}`, `মানে ${x}, ${y}-এর চেয়ে বড়ো অথবা সমান`),
    '=': (x, y) => T(`means ${x} is equal to ${y}`, `মানে ${x}, ${y}-এর সমান`),
    '≤': (x, y) => T(`means ${x} is smaller than or equal to ${y}`, `মানে ${x}, ${y}-এর চেয়ে ছোটো অথবা সমান`),
    '<': (x, y) => T(`means ${x} is smaller than ${y}`, `মানে ${x}, ${y}-এর চেয়ে ছোটো`),
  },
  negative: {
    '>': (x, y) => T(`means ${x} is neither smaller than nor equal to ${y}`, `মানে ${x}, ${y}-এর চেয়ে ছোটোও নয়, সমানও নয়`),
    '≥': (x, y) => T(`means ${x} is not smaller than ${y}`, `মানে ${x}, ${y}-এর চেয়ে ছোটো নয়`),
    '=': (x, y) => T(`means ${x} is neither greater than nor smaller than ${y}`, `মানে ${x}, ${y}-এর চেয়ে বড়োও নয়, ছোটোও নয়`),
    '≤': (x, y) => T(`means ${x} is not greater than ${y}`, `মানে ${x}, ${y}-এর চেয়ে বড়ো নয়`),
    '<': (x, y) => T(`means ${x} is neither greater than nor equal to ${y}`, `মানে ${x}, ${y}-এর চেয়ে বড়োও নয়, সমানও নয়`),
  },
};
const CODED_FRAMINGS = ['signs', 'words', 'negative'];
function codedSymbols(d = 3, framing) {
  const fr = framing ?? { 2: 'signs', 3: pick(['signs', 'words']), 4: pick(['words', 'negative']), 5: 'negative' }[d];
  const nConc = d === 5 ? pick([2, 3]) : 2;
  const p = puzzle(d, bools(nConc), { n: d === 2 ? 4 : d === 3 ? 4 : 5 });
  if (!p) return null;
  const syms = shuffle(SYMBOLS);
  const code = Object.fromEntries(OPS.map((op, i) => [op, syms[i]]));
  const enc = (s) => `${s.a} ${code[s.op]} ${s.b}`;
  const truth = checked(p.S, p.concs);
  const opts = vectorOptions(nConc === 2 ? TWO_OPTS : THREE_OPTS, keyOf(truth), conclusionTraps(p.concs.map((c) => ({ a: c.a, op: code[c.op], b: c.b })), truth));
  const [x, y] = pick([['X', 'Y'], ['A', 'B'], ['P', 'Q'], ['M', 'N']]).map((l) => l);
  const lines = shuffle(OPS).map((op) => {
    const m = MEANINGS[fr][op](x, y);
    return T(`${x} ${code[op]} ${y} ${m.en}.`, `${x} ${code[op]} ${y} ${m.bn}।`);
  });
  const s = stList(p.st.map(enc));
  const cl = concLines(p.concs.map(enc));
  const head = pick([
    T('In this question, symbols are used with the following meanings. Find which conclusion is/are definitely true.', 'এই প্রশ্নে কয়েকটি সংকেত (symbol) নীচের অর্থে ব্যবহার করা হয়েছে। কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য তা বের করো।'),
    T('Read the meaning of each symbol, then decide which of the conclusions is/are definitely true.', 'প্রতিটি সংকেতের (symbol) অর্থ পড়ে নাও, তারপর ঠিক করো কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য।'),
  ]);
  const stem = T(
    `${head.en}\n\n${lines.map((l) => l.en).join('\n')}\n\nStatements:\n${s.en}\nConclusions:\n${cl}`,
    `${head.bn}\n\n${lines.map((l) => l.bn).join('\n')}\n\nবিবৃতি:\n${s.bn}\nসিদ্ধান্ত:\n${cl}`,
  );
  const decoded = p.st.map(txt).join(', ');
  const dc = p.concs.map((c, i) => `${ROMAN[i]}. ${txt(c)}`).join(', ');
  const steps = [
    T(`Decode first. Statements: ${decoded}. Conclusions: ${dc}.`, `আগে সংকেত ভাঙো। বিবৃতি: ${decoded}। সিদ্ধান্ত: ${dc}।`),
    ...p.concs.map((c, i) => explain(p.tr, c, `${ROMAN[i]}.`, truth[i])),
    lastStep(opts.correct),
  ];
  return make('coded_symbols', ['coded', fr], d, stem, opts, steps,
    T('Write the real signs over the symbols before you compare anything.', 'তুলনা শুরু করার আগে প্রতিটি সংকেতের ওপর আসল চিহ্নটি লিখে নাও।'));
}

// ───────────────────────────── 6. missing_sign ─────────────────────────────
const MISSING_FRAMINGS = ['one_blank', 'one_blank', 'two_blanks', 'expression', 'expression_both'];
const CIRCLED = ['(1)', '(2)'];
const signOpt = (op) => T(`Sign ${op}`, `চিহ্ন ${op}`);
const pairOpt = ([x, y]) => T(`First ${x}, then ${y}`, `প্রথমে ${x}, পরে ${y}`);

const printChain = (letters, ops) => letters[0] + ops.map((o, i) => ` ${o} ${letters[i + 1]}`).join('');
const chainSt = (letters, ops) => ops.map((op, i) => ({ a: letters[i], op, b: letters[i + 1] }));

function missingSign(d = 2, framing) {
  const fr = framing ?? { 1: 'one_blank', 2: pick(['one_blank', 'expression']), 3: pick(['one_blank', 'expression', 'two_blanks']), 4: pick(['two_blanks', 'expression_both']), 5: pick(['two_blanks', 'expression_both']) }[d];
  const n = { 1: 4, 2: pick([4, 5]), 3: 5, 4: pick([5, 6]), 5: 6 }[d];
  const letters = lettersFor(n);
  const base = tree(letters, d, true).map((s) => s.op);

  if (fr === 'one_blank' || fr === 'two_blanks') {
    const blanks = fr === 'one_blank' ? [ri(0, n - 2)] : shuffle([...Array(n - 1).keys()]).slice(0, 2).sort((a, b) => a - b);
    const fill = (vals) => base.map((o, i) => (blanks.includes(i) ? vals[blanks.indexOf(i)] : o));
    // the conclusion must reach across every blank
    const lo = ri(0, blanks[0]);
    const hi = ri(blanks.at(-1) + 1, n - 1);
    if (hi - lo < 2) return null;
    const [a, b] = rand() < 0.3 ? [letters[hi], letters[lo]] : [letters[lo], letters[hi]];
    const choices = fr === 'one_blank' ? OPS.map((o) => [o]) : OPS.flatMap((x) => OPS.map((y) => [x, y]));
    const goals = shuffle(d === 1 ? ['>', '<'] : ['>', '<', '≥', '≤', '=']);
    for (const op of goals) {
      const conc = { a, op, b };
      const good = [];
      const bad = [];
      for (const v of choices) {
        const k = solver(chainSt(letters, fill(v))).kind(conc);
        if (k === 'true') good.push(v);
        else if (k === 'false') bad.push(v);
      }
      if (!good.length || bad.length < 3) continue;
      const right = pick(good);
      const shown = base.map((o, i) => (blanks.includes(i) ? (fr === 'one_blank' ? '?' : CIRCLED[blanks.indexOf(i)]) : o));
      // near misses first: they differ from the right choice in one place or only in strictness
      const loose = (v) => solver(chainSt(letters, fill(v))).sure({ a, op: op === '>' ? '≥' : op === '<' ? '≤' : op, b });
      const near = shuffle(bad.filter(loose));
      const wrongSigns = [...near.slice(0, 2), ...shuffle(bad.filter((v) => !near.slice(0, 2).includes(v)))].slice(0, 3);
      const f = fr === 'one_blank' ? (v) => signOpt(v[0]) : pairOpt;
      const wrong = wrongSigns.map((v) => {
        const p = pathBetween(chainSt(letters, fill(v)), a, b);
        return { ...f(v), trap: T(`This gives ${chainText(p)}, which does not make ${txt(conc)} certain.`, `এতে হয় ${chainText(p)}, যা থেকে ${txt(conc)} নিশ্চিত হয় না।`) };
      });
      const expr = printChain(letters, shown);
      const stem = fr === 'one_blank'
        ? pick([
          T(`Which sign should replace the question mark (?) so that ${txt(conc)} is definitely true?\n\nExpression: ${expr}`, `প্রশ্নচিহ্নের (?) জায়গায় কোন চিহ্ন বসালে ${txt(conc)} নিশ্চিতভাবে সত্য হবে?\n\nরাশি: ${expr}`),
          T(`In the expression below, one sign is missing. Which sign makes the conclusion ${txt(conc)} definitely true?\n\nExpression: ${expr}`, `নীচের রাশিতে একটি চিহ্ন নেই। কোন চিহ্ন বসালে সিদ্ধান্ত ${txt(conc)} নিশ্চিতভাবে সত্য হয়?\n\nরাশি: ${expr}`),
        ])
        : pick([
          T(`Which signs should fill the blanks (1) and (2), in that order, so that ${txt(conc)} is definitely true?\n\nExpression: ${expr}`, `ফাঁকা জায়গা (1) ও (2)-এ পরপর কোন দুটি চিহ্ন বসালে ${txt(conc)} নিশ্চিতভাবে সত্য হবে?\n\nরাশি: ${expr}`),
          T(`Two signs are missing in the expression, marked (1) and (2). Choose the pair that makes ${txt(conc)} definitely true.\n\nExpression: ${expr}`, `রাশিতে (1) ও (2) চিহ্নিত দুটি জায়গায় চিহ্ন নেই। কোন জোড়া বসালে ${txt(conc)} নিশ্চিতভাবে সত্য হয়?\n\nরাশি: ${expr}`),
        ]);
      const full = chainSt(letters, fill(right));
      const part = chainText(pathBetween(full, a, b));
      const need = {
        '>': T('every sign on the way must be >, ≥ or =, with at least one >', 'পথের প্রতিটি চিহ্ন >, ≥ বা = হতে হবে, আর অন্তত একটি > চাই'),
        '<': T('every sign on the way must be <, ≤ or =, with at least one <', 'পথের প্রতিটি চিহ্ন <, ≤ বা = হতে হবে, আর অন্তত একটি < চাই'),
        '≥': T('every sign on the way must be ≥ or =, with at least one ≥, and no >', 'পথের প্রতিটি চিহ্ন ≥ বা = হতে হবে, অন্তত একটি ≥ চাই, কোনো > চলবে না'),
        '≤': T('every sign on the way must be ≤ or =, with at least one ≤, and no <', 'পথের প্রতিটি চিহ্ন ≤ বা = হতে হবে, অন্তত একটি ≤ চাই, কোনো < চলবে না'),
        '=': T('every sign on the way must be =', 'পথের প্রতিটি চিহ্ন = হতে হবে'),
      }[op];
      const firstBad = chainText(pathBetween(chainSt(letters, fill(wrongSigns[0])), a, b));
      const steps = [
        T(`For ${txt(conc)}, ${need.en}.`, `${txt(conc)} পেতে ${need.bn}।`),
        T(`With ${f(right).en.replace('Sign ', 'the sign ').replace('First', 'first')}, the path is ${part}, so ${txt(conc)} is true.`, `${f(right).bn} বসালে পথটি হয় ${part}, তাই ${txt(conc)} সত্য।`),
        T(`Compare one wrong choice: it gives ${firstBad}, which does not guarantee ${txt(conc)}.`, `একটি ভুল বিকল্প দেখো: তাতে হয় ${firstBad}, যা থেকে ${txt(conc)} নিশ্চিত নয়।`),
      ];
      return make('missing_sign', ['missing_sign', fr], d, stem, { correct: f(right), wrong }, steps, SHORT_PATH);
    }
    return null;
  }

  // Which of four expressions makes the conclusion(s) definitely true?
  const both = fr === 'expression_both';
  const lo = ri(0, n - 3);
  const hi = ri(lo + 2, n - 1);
  const goalOps = d <= 2 ? ['>', '<'] : ['>', '<', '≥', '≤'];
  const concs = [{ a: letters[lo], op: pick(goalOps), b: letters[hi] }];
  if (both) {
    const free = [];
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (i !== lo || j !== hi) free.push([i, j]);
    const [i, j] = pick(free);
    concs.push({ a: letters[j], op: pick(['<', '≤', '>', '≥']), b: letters[i] });
  }
  const seen = new Set();
  const good = [];
  const bad = [];
  for (let t = 0; t < 400 && (!good.length || bad.length < 3); t++) {
    // each try is the same letters in the same order with one, two or three signs changed
    const ops = good.length ? good[0].slice() : base.slice();
    const changes = ri(1, 3);
    for (let c = 0; c < changes; c++) ops[ri(0, n - 2)] = pick(OPS);
    const key = ops.join('');
    if (seen.has(key)) continue;
    seen.add(key);
    const S = solver(chainSt(letters, ops));
    const kinds = concs.map((c) => S.kind(c));
    if (kinds.every((k) => k === 'true')) good.push(ops);
    else if (kinds.includes('false') && bad.length < 3 && good.length) bad.push(ops);
  }
  if (!good.length || bad.length < 3) return null;
  const opt = (ops) => T(printChain(letters, ops), printChain(letters, ops));
  const failing = (ops) => concs.find((c) => !solver(chainSt(letters, ops)).sure(c));
  const wrong = bad.map((ops) => {
    const c = failing(ops);
    const way = chainText(pathBetween(chainSt(letters, ops), c.a, c.b));
    return { ...opt(ops), trap: T(`Here the path is ${way}, so ${txt(c)} is not certain.`, `এখানে পথটি ${way}, তাই ${txt(c)} নিশ্চিত নয়।`) };
  });
  const list = concs.map(txt);
  const stem = both
    ? T(`In which of the following expressions are both ${list[0]} and ${list[1]} definitely true?`, `নীচের কোন রাশিতে ${list[0]} এবং ${list[1]}, দুটিই নিশ্চিতভাবে সত্য?`)
    : pick([
      T(`Which of the following expressions makes ${list[0]} definitely true?`, `নীচের কোন রাশিটি ${list[0]}-কে নিশ্চিতভাবে সত্য করে?`),
      T(`In which of the following expressions is ${list[0]} definitely true?`, `নীচের কোন রাশিতে ${list[0]} নিশ্চিতভাবে সত্য?`),
    ]);
  const full = chainSt(letters, good[0]);
  const c0 = failing(bad[0]);
  const steps = [
    T(`In each option, look only at the part between the two letters asked: ${list.join(' and ')}.`, `প্রতিটি বিকল্পে শুধু জিজ্ঞাসা করা দুটি অক্ষরের মাঝের অংশ দেখো: ${list.join(' এবং ')}।`),
    ...concs.map((c) => {
      const way = chainText(pathBetween(full, c.a, c.b));
      return T(`In ${printChain(letters, good[0])} the path is ${way}, so ${txt(c)} is true.`, `${printChain(letters, good[0])}-এ পথটি ${way}, তাই ${txt(c)} সত্য।`);
    }),
    T(`One wrong option has ${chainText(pathBetween(chainSt(letters, bad[0]), c0.a, c0.b))}, which does not guarantee ${txt(c0)}.`, `একটি ভুল বিকল্পে আছে ${chainText(pathBetween(chainSt(letters, bad[0]), c0.a, c0.b))}, যা থেকে ${txt(c0)} নিশ্চিত নয়।`),
  ];
  return make('missing_sign', ['missing_sign', fr], d, stem, { correct: opt(good[0]), wrong }, steps, SHORT_PATH);
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = { twoConclusions, singleChain, threeConclusions, eitherOr, codedSymbols, missingSign };
/** Difficulty shares of each generator; together about 15/25/32/19/9 percent. */
const LEVELS = {
  twoConclusions: [[1, 25], [2, 35], [3, 30], [4, 10]],
  singleChain: [[1, 40], [2, 40], [3, 20]],
  threeConclusions: [[3, 45], [4, 35], [5, 20]],
  eitherOr: [[2, 20], [3, 38], [4, 30], [5, 12]],
  codedSymbols: [[2, 20], [3, 35], [4, 30], [5, 15]],
  missingSign: [[1, 15], [2, 25], [3, 30], [4, 20], [5, 10]],
};
/** One difficulty per call, retried so that hard levels are not lost to rejections. */
const retry = (name) => () => {
  const d = weighted(LEVELS[name]);
  for (let i = 0; i < 40; i++) { const q = GENERATORS[name](d); if (q) return q; }
  return null;
};

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: ['twoConclusions', 'singleChain', 'threeConclusions', 'twoConclusions', 'eitherOr', 'codedSymbols', 'missingSign'].map(retry) }],
  GENERATORS,
  LEVELS,
  FRAMINGS: { twoConclusions: TWO_FRAMINGS, singleChain: CHAIN_FRAMINGS, threeConclusions: TWO_FRAMINGS, eitherOr: EITHER_FRAMINGS, codedSymbols: CODED_FRAMINGS, missingSign: MISSING_FRAMINGS },
  _internal: { weakOrders, solver, hiddenEither },
};
