'use strict';

/**
 * Reasoning: Alphabet Test (WBP / KP Constable, WBPSC Clerkship).
 *
 * Eight question types, one per pattern in db/patterns/reasoning/alphabet_test.js:
 *   letter_position      A = 1 ... Z = 26, reverse positions, kth letter from the right   (d1-2)
 *   opposite_letter      opposite pairs (sum of positions = 27)                           (d1-2)
 *   letters_between      letters between two letters, the letter midway                    (d2-3)
 *   nth_from_end         "7th to the right of the 15th letter from the left", also in a
 *                        reversed / half-reversed / thinned-out alphabet                   (d3-5)
 *   dictionary_order     arrange words as in a dictionary                                  (d2-3)
 *   word_formation       which word can / cannot be made from the letters of a word        (d3)
 *   letter_pairs         pairs with as many letters between them in the word as in the
 *                        alphabet                                                          (d4-5)
 *   sequence_counting    letter-number-symbol arrangement: "how many consonants are
 *                        immediately followed by a number" and element positions           (d3-5)
 *
 * Every answer is computed here by the solver functions (exported for the tests);
 * options that could also be right are rejected, and the runner retries on null.
 */

const { ri, pick, shuffle, sample, T, build } = require('../common');

const TOPIC = 'alphabet_test';
const AZ = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const VOWELS = new Set([...'AEIOU']);

// ───────────────────────────── helpers ─────────────────────────────
const posOf = (c) => AZ.indexOf(c) + 1;
const letterAt = (n) => (Number.isInteger(n) && n >= 1 && n <= 26 ? AZ[n - 1] : null);

function ordEn(n) {
  const s = n % 100;
  if (s >= 11 && s <= 13) return `${n}th`;
  return `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'}`;
}
const ORD_BN = { 1: 'ম', 2: 'য়', 3: 'য়', 4: 'র্থ', 5: 'ম', 6: 'ষ্ঠ', 7: 'ম', 8: 'ম', 9: 'ম', 10: 'ম' };
const ordBn = (n) => `${n}${ORD_BN[n] || 'তম'}`;
const NUM_EN = ['no', 'one', 'two', 'three', 'four', 'five'];
const NUM_BN = ['কোনো', 'একটি', 'দুটি', 'তিনটি', 'চারটি', 'পাঁচটি'];

/** EJOTY anchor sentence for a position: "R is 3 after O (15), so R = 18". */
function anchor(n) {
  const L = letterAt(n);
  if (n < 5) return T(`Count from A: ${AZ.slice(0, n).join(', ')}, so ${L} = ${n}.`, `A থেকে গোনো: ${AZ.slice(0, n).join(', ')}, তাই ${L} = ${n}।`);
  const a = Math.min(25, Math.max(5, Math.round(n / 5) * 5));
  const A = letterAt(a);
  if (a === n) return T(`${L} is an EJOTY letter: ${L} = ${n}.`, `${L} হল EJOTY-র একটি বর্ণ: ${L} = ${n}।`);
  const d = n - a;
  return d > 0
    ? T(`${L} is ${d} after ${A} (${a}), so ${L} = ${a} + ${d} = ${n}.`, `${L} হল ${A}-এর (${a}) ${d} ঘর পরে, তাই ${L} = ${a} + ${d} = ${n}।`)
    : T(`${L} is ${-d} before ${A} (${a}), so ${L} = ${a} − ${-d} = ${n}.`, `${L} হল ${A}-এর (${a}) ${-d} ঘর আগে, তাই ${L} = ${a} − ${-d} = ${n}।`);
}

/**
 * Options whose text is the same in both languages (letters, numbers, words, orders).
 * hints = [[value, trapEn, trapBn]] (realistic mistakes) are used first, then fill.
 */
function mkOpts(ans, hints = [], fill = []) {
  const seen = new Set([String(ans)]);
  const wrong = [];
  const add = (v, trap) => {
    if (v === null || v === undefined || wrong.length === 3) return;
    const s = String(v);
    if (seen.has(s)) return;
    seen.add(s);
    wrong.push(trap ? { en: s, bn: s, trap } : { en: s, bn: s });
  };
  for (const [v, en, bn] of hints) add(v, en ? { en, bn } : null);
  for (const v of fill) add(v);
  if (wrong.length < 3) return null;
  return { correct: { en: String(ans), bn: String(ans) }, wrong };
}
const countFill = (ans) => [ans + 1, ans - 1, ans + 2, ans - 2, ans + 3].filter((v) => v >= 0);

// ───────────────────────────── solvers (exported) ─────────────────────────────
/** Arrangement of the alphabet used by nth_from_end. */
const ARRANGEMENTS = {
  normal: { list: () => AZ.slice() },
  reversed: { list: () => AZ.slice().reverse() },
  first_half_reversed: { list: () => [...AZ.slice(0, 13).reverse(), ...AZ.slice(13)] },
  second_half_reversed: { list: () => [...AZ.slice(0, 13), ...AZ.slice(13).reverse()] },
  odd_only: { list: () => AZ.filter((_, i) => i % 2 === 0) }, // A C E ... Y (B, D, F ... removed)
};

/** k-th from `from` end, then m places towards `dir`. Returns { start, target } as 0-based indexes, or null. */
function nthIndex(len, from, k, dir, m) {
  const start = from === 'left' ? k - 1 : len - k;
  const target = dir === 'right' ? start + m : start - m;
  if (start < 0 || start >= len || target < 0 || target >= len) return null;
  return { start, target };
}

const lettersBetween = (a, b) => Math.abs(posOf(a) - posOf(b)) - 1;

/** Dictionary order of upper-case A-Z words (a word that is the start of a longer one comes first). */
const dictSort = (words) => words.slice().sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));

function letterCounts(w) {
  const m = new Map();
  for (const c of w) m.set(c, (m.get(c) || 0) + 1);
  return m;
}
/** Letters `word` needs beyond what `source` has: [{ letter, need, have }]. Empty = can be formed. */
function shortage(source, word) {
  const have = letterCounts(source);
  const out = [];
  for (const [c, need] of letterCounts(word)) if ((have.get(c) || 0) < need) out.push({ letter: c, need, have: have.get(c) || 0 });
  return out;
}
const canForm = (source, word) => shortage(source, word).length === 0;

/** Pairs (i < j) in `word` whose alphabet distance equals their distance in the word. */
function letterPairs(word) {
  const pairs = [];
  for (let i = 0; i < word.length; i++) {
    for (let j = i + 1; j < word.length; j++) {
      const d = posOf(word[j]) - posOf(word[i]);
      if (Math.abs(d) === j - i) pairs.push({ i, j, a: word[i], b: word[j], forward: d > 0 });
    }
  }
  return { total: pairs.length, forward: pairs.filter((p) => p.forward).length, backward: pairs.filter((p) => !p.forward).length, pairs };
}

const kindOf = (c) => (/^[A-Z]$/.test(c) ? (VOWELS.has(c) ? 'vowel' : 'consonant') : /^[0-9]$/.test(c) ? 'number' : 'symbol');
const isKind = (c, k) => c !== undefined && (k === 'letter' ? /^[A-Z]$/.test(c) : kindOf(c) === k);
/** Count elements of kind `what` with `before` immediately before and `after` immediately after (null = any). */
function seqMatches(seq, what, before, after) {
  const idx = [];
  seq.forEach((c, i) => {
    if (!isKind(c, what)) return;
    if (before && !isKind(seq[i - 1], before)) return;
    if (after && !isKind(seq[i + 1], after)) return;
    idx.push(i);
  });
  return idx;
}

// ───────────────────────────── word banks ─────────────────────────────
// Common English words (all real, upper case). Used for word formation and easy dictionary order.
const COMMON = `ABLE ACT AGE AIM AIR ARM ART BAG BAND BANK BARN BASE BAT BEAN BEAR BEAT BED BELT BEST BIRD BITE BOAT BODY BOLD BONE BOOK BORN BOX BRAIN BREAD BRICK BUS CAKE CALM CAMP CANE CARD CARE CART CASE CAT CHAIR CITY CLAIM CLAY COAT COIN COLD COMB CORN COST CREAM CROWN CUP DARK DATE DEAR DEER DESK DIET DINE DIRT DOG DOOR DOT DREAM DRUM DUST EAR EARN EAST EDIT EMAIL EXAM EXIT FACE FACT FAIR FAME FARM FAST FATE FEAR FEAT FILE FINE FIRE FISH FLAG FOAM FOOT FORM FROG GAIN GAME GATE GEAR GIFT GOAT GOLD HAIR HAND HARM HEAT HERO HINT HOME HORN HOST IDEA INCH IRON ITEM JOIN KING KITE LAMP LAND LANE LATE LEAF LIME LINE LION LOAN MAIN MAIL MALE MANGO MAP MARK MATE MEAL MEAT MENU METAL MILE MINE MINT MOAT MODE MOON MOTION NAME NATION NEAR NEST NOTE OATH OCEAN OMEN ONION OPEN ORAL PAIN PAINT PALM PANT PARK PART PATH PEAR PEN PIANO PILOT PINE PLAN PLANT PLATE POEM POET POINT POND PORT RAIN RAT RATE RICE RING RISE ROAD ROLE ROOM ROSE SAIL SALT SAND SEAT SIGN SILK SNOW SOAP SOIL SONG STAR STATION STEM STONE TAIL TAME TEAM TEAR TENT TIGER TIME TOAST TONE TRAIN TREE TRIM TUNE UNIT VAN VOTE WAIT WATER WIND WINTER WOOD YARN ZONE`.split(/\s+/);

// Long words that letters are taken from (word formation).
const SOURCES = ['EXAMINATION', 'CONSTITUTION', 'ADMINISTRATION', 'INDEPENDENCE', 'CORPORATION', 'TEMPERATURE', 'PARLIAMENT', 'GOVERNMENT', 'INFORMATION', 'MANAGEMENT', 'ENVIRONMENT', 'COMMUNICATION', 'CERTIFICATE', 'DEPARTMENT', 'PERSONALITY', 'REGISTRATION', 'DEMONSTRATION', 'CHAMPIONSHIP', 'DETERMINATION', 'ESTABLISHMENT', 'INTELLIGENCE', 'CONSTABLE', 'POLICEMAN', 'PROTECTION', 'AGRICULTURE', 'LEGISLATURE', 'TRANSPORTATION', 'METROPOLITAN', 'DISTRIBUTION', 'HOSPITALITY'];

// Words that start the same way (harder dictionary order).
const DICT_GROUPS = [
  'PRESENT PRESERVE PRESIDENT PRESS PRESSURE PRESTIGE PRESUME',
  'CONTAIN CONTENT CONTEST CONTEXT CONTINUE CONTRACT CONTROL',
  'STATE STATIC STATION STATISTICS STATUE STATUS',
  'MANAGE MANDATE MANGO MANIFEST MANNER MANUAL MANY',
  'DEPART DEPEND DEPOSIT DEPRESS DEPTH DEPUTY',
  'PRINCE PRINCIPAL PRINCIPLE PRINT PRIOR PRISON PRIVATE',
  'COMMAND COMMENT COMMERCE COMMIT COMMON COMMUNITY',
  'RECEIVE RECENT RECIPE RECORD RECOVER RECRUIT RECTANGLE',
  'TRANSFER TRANSFORM TRANSIT TRANSLATE TRANSMIT TRANSPORT',
  'POLICE POLICY POLISH POLITE POLITICS POLL POLLUTION',
  'ELECT ELECTION ELECTRIC ELEGANT ELEMENT ELEPHANT ELEVATE',
  'INFANT INFECT INFER INFLATE INFLUENCE INFORM',
  'CHARACTER CHARGE CHARIOT CHARITY CHARM CHART',
  'BRIDGE BRIEF BRIGHT BRILLIANT BRING BRISK',
  'STRAIN STRANGE STRATEGY STREAM STREET STRENGTH STRESS STRICT',
  'MOTHER MOTION MOTIVE MOTOR MOTTO',
  'PART PARTIAL PARTICLE PARTITION PARTNER PARTY',
  'CAPABLE CAPACITY CAPITAL CAPTAIN CAPTION CAPTURE',
  'NATION NATIONAL NATIVE NATURAL NATURE',
  'SIGN SIGNAL SIGNATURE SIGNIFY SILENCE SILVER',
  'GRACE GRADE GRADUAL GRAIN GRAND GRANT GRAPH',
  'MEDAL MEDIA MEDICAL MEDICINE MEDIUM MEDITATE',
].map((s) => s.split(' '));

// Words with no repeated letter (letter pairs).
const PAIR_WORDS = [...new Set([
  ...COMMON, 'FORMULATE', 'BLACKSMITH', 'HOSPITAL', 'COMPUTER', 'DOCUMENT', 'PLANET', 'MOTHER', 'GARDEN', 'CHAPTER', 'DIRECTOR',
  'PUBLISHED', 'UNIFORM', 'KINGDOM', 'JOURNEY', 'MONARCHY', 'PRODUCT', 'FIGHTER', 'TRIANGLE', 'MULTIPLE', 'DOLPHIN', 'CAMPING',
  'PARDONS', 'WORKING', 'ORCHESTRA', 'HYDROGEN', 'COUNTRY', 'MARKET', 'SECTION', 'NUMBER', 'FIELD', 'GROUP', 'LIGHT', 'QUICK',
  'BRAVE', 'CLOTH', 'MAGIC', 'STORY', 'WORLD', 'FRESH', 'CHILD', 'HUMAN', 'CRISP', 'GLOBE', 'FRUIT', 'JUDGE', 'OFTEN',
])].filter((w) => w.length >= 5 && w.length <= 10 && new Set(w).size === w.length);

// ───────────────────────────── 1. letter_position ─────────────────────────────
const POSITION_FRAMINGS = ['pos', 'letter_at', 'reverse_pos', 'from_right'];

function letterPosition(framing = pick(POSITION_FRAMINGS)) {
  const n = ri(2, 25);
  const L = letterAt(n);
  let stem; let opts; let steps; let difficulty = 1;
  if (framing === 'pos') {
    stem = T(`What is the position of the letter ${L} in the English alphabet (A = 1, B = 2, ...)?`, `ইংরেজি বর্ণমালায় (A = 1, B = 2, ...) ${L} বর্ণটির অবস্থান কত?`);
    opts = mkOpts(n, [
      [27 - n, `That is the position of ${L} counted from Z.`, `ওটা Z থেকে গুনলে ${L}-এর অবস্থান।`],
      [n + 1, 'Counted one letter too many.', 'একটি বর্ণ বেশি গোনা হয়েছে।'],
      [n - 1, 'Counted one letter too few.', 'একটি বর্ণ কম গোনা হয়েছে।'],
    ], [n + 2, n - 2]);
    steps = [T('Remember the anchors EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25.', 'মনে রাখো EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25।'), anchor(n)];
  } else if (framing === 'letter_at') {
    stem = T(`Which is the ${ordEn(n)} letter of the English alphabet from the left?`, `ইংরেজি বর্ণমালার বাঁ দিক থেকে ${ordBn(n)} বর্ণ কোনটি?`);
    opts = mkOpts(L, [
      [letterAt(27 - n), `That is the ${ordEn(n)} letter from the right (Z) end.`, `ওটা ডান দিক (Z) থেকে ${ordBn(n)} বর্ণ।`],
      [letterAt(n + 1), 'Counted one letter too many.', 'একটি বর্ণ বেশি গোনা হয়েছে।'],
      [letterAt(n - 1), 'Counted one letter too few.', 'একটি বর্ণ কম গোনা হয়েছে।'],
    ], [letterAt(n + 2), letterAt(n - 2)]);
    steps = [T('Use EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25, then count on or back.', 'EJOTY কাজে লাগাও: E = 5, J = 10, O = 15, T = 20, Y = 25, তারপর সামনে বা পিছনে গোনো।'), anchor(n)];
  } else if (framing === 'reverse_pos') {
    difficulty = 2;
    stem = T(`If the English alphabet is numbered from the end (Z = 1, Y = 2, ...), what number will ${L} get?`, `ইংরেজি বর্ণমালাকে শেষ দিক থেকে গুনলে (Z = 1, Y = 2, ...) ${L} কোন সংখ্যা পাবে?`);
    opts = mkOpts(27 - n, [
      [n, `${n} is the usual position of ${L} from A, not from Z.`, `${n} হল A থেকে ${L}-এর সাধারণ অবস্থান, Z থেকে নয়।`],
      [26 - n, 'Use 27 − position, not 26 − position.', '26 − অবস্থান নয়, 27 − অবস্থান নিতে হবে।'],
      [28 - n, 'Use 27 − position, not 28 − position.', '28 − অবস্থান নয়, 27 − অবস্থান নিতে হবে।'],
    ], [29 - n, 25 - n]);
    steps = [anchor(n), T(`Reverse position = 27 − ${n} = ${27 - n}.`, `বিপরীত অবস্থান = 27 − ${n} = ${27 - n}।`)];
  } else {
    difficulty = 2;
    const k = n;
    const p = 27 - k;
    stem = T(`Which is the ${ordEn(k)} letter from the right end of the English alphabet?`, `ইংরেজি বর্ণমালার ডান দিক থেকে ${ordBn(k)} বর্ণ কোনটি?`);
    opts = mkOpts(letterAt(p), [
      [letterAt(k), `${letterAt(k)} is the ${ordEn(k)} letter from the LEFT.`, `${letterAt(k)} হল বাঁ দিক থেকে ${ordBn(k)} বর্ণ।`],
      [letterAt(26 - k), 'Use 27 − k, not 26 − k.', '26 − k নয়, 27 − k নিতে হবে।'],
      [letterAt(28 - k), 'Use 27 − k, not 28 − k.', '28 − k নয়, 27 − k নিতে হবে।'],
    ], [letterAt(29 - k), letterAt(25 - k)]);
    steps = [T(`${ordEn(k)} from the right = (27 − ${k}) = ${ordEn(p)} from the left.`, `ডান দিক থেকে ${ordBn(k)} = বাঁ দিক থেকে (27 − ${k}) = ${ordBn(p)}।`), anchor(p)];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'letter_position', pattern: 'letter_position', tags: ['alphabet', 'position', framing],
    difficulty, time: difficulty === 1 ? 20 : 30, stem, ...opts, steps,
    shortcut: T('EJOTY = 5, 10, 15, 20, 25. Position from Z = 27 − position from A.', 'EJOTY = 5, 10, 15, 20, 25। Z থেকে অবস্থান = 27 − A থেকে অবস্থান।'),
  });
}

// ───────────────────────────── 2. opposite_letter ─────────────────────────────
const OPPOSITE_FRAMINGS = ['single', 'is_pair', 'not_pair'];
const pairText = (a, b) => `${letterAt(a)} – ${letterAt(b)}`;

function oppositeLetter(framing = pick(OPPOSITE_FRAMINGS)) {
  const intro = T('In the English alphabet, A and Z, B and Y, C and X, ... are opposite letters.', 'ইংরেজি বর্ণমালায় A ও Z, B ও Y, C ও X, ... পরস্পরের বিপরীত বর্ণ।');
  let stem; let opts; let steps; let difficulty = 1;
  if (framing === 'single') {
    const n = ri(2, 25);
    const half = n <= 13 ? n + 13 : n - 13;
    stem = T(`${intro.en} What is the opposite letter of ${letterAt(n)}?`, `${intro.bn} ${letterAt(n)}-এর বিপরীত বর্ণ কোনটি?`);
    opts = mkOpts(letterAt(27 - n), [
      [letterAt(26 - n), 'Opposite = 27 − position; 26 − position is one letter short.', 'বিপরীত = 27 − অবস্থান; 26 − অবস্থান নিলে এক ঘর কম হয়।'],
      [letterAt(28 - n), 'Opposite = 27 − position; 28 − position is one letter too far.', 'বিপরীত = 27 − অবস্থান; 28 − অবস্থান নিলে এক ঘর বেশি হয়।'],
      [letterAt(half), 'Moving 13 places is not the opposite letter.', '13 ঘর সরলে বিপরীত বর্ণ পাওয়া যায় না।'],
    ], [letterAt(n), letterAt(27 - n + 2), letterAt(27 - n - 2)]);
    steps = [anchor(n), T(`Opposite letter = 27 − ${n} = ${27 - n} = ${letterAt(27 - n)}.`, `বিপরীত বর্ণ = 27 − ${n} = ${27 - n} = ${letterAt(27 - n)}।`)];
  } else {
    difficulty = 2;
    const want = framing === 'is_pair';
    // a set of 4 pairs; exactly one (is_pair) or exactly three (not_pair) have sum 27.
    const firsts = sample([...Array(11).keys()].map((i) => i + 2), 4); // 2..12
    const offs = shuffle([-1, 1, pick([-1, 1])]);
    const pairs = firsts.map((a, i) => {
      const good = want ? i === 0 : i !== 0;
      return good ? [a, 27 - a] : [a, 27 - a + (want ? offs[i - 1] : pick([-1, 1]))];
    }).map(([a, b]) => (pick([true, false]) ? [a, b] : [b, a]));
    const ok = pairs.filter(([a, b]) => a + b === 27);
    if (ok.length !== (want ? 1 : 3)) return null;
    const ansPair = want ? ok[0] : pairs.find(([a, b]) => a + b !== 27);
    const others = pairs.filter((p) => p !== ansPair);
    stem = want
      ? T(`${intro.en} Which of the following is a pair of opposite letters?`, `${intro.bn} নীচের কোনটি একটি বিপরীত বর্ণের জোড়া?`)
      : T(`${intro.en} Which of the following is NOT a pair of opposite letters?`, `${intro.bn} নীচের কোনটি বিপরীত বর্ণের জোড়া নয়?`);
    const correct = T(pairText(...ansPair), pairText(...ansPair));
    const wrong = others.map(([a, b]) => ({
      ...T(pairText(a, b), pairText(a, b)),
      trap: want
        ? T(`${letterAt(a)} + ${letterAt(b)} = ${a} + ${b} = ${a + b}, not 27.`, `${letterAt(a)} + ${letterAt(b)} = ${a} + ${b} = ${a + b}, 27 নয়।`)
        : T(`${letterAt(a)} + ${letterAt(b)} = ${a} + ${b} = 27, so this IS an opposite pair.`, `${letterAt(a)} + ${letterAt(b)} = ${a} + ${b} = 27, তাই এটি বিপরীত জোড়াই।`),
    }));
    opts = { correct, wrong };
    const [a, b] = ansPair;
    steps = [
      T('Two letters are opposite when their positions add up to 27.', 'দুটি বর্ণের অবস্থানের যোগফল 27 হলে তারা বিপরীত বর্ণ।'),
      T(`Check each pair: ${pairs.map(([x, y]) => `${letterAt(x)} + ${letterAt(y)} = ${x + y}`).join('; ')}.`, `প্রতিটি জোড়া যাচাই করো: ${pairs.map(([x, y]) => `${letterAt(x)} + ${letterAt(y)} = ${x + y}`).join('; ')}।`),
      want
        ? T(`Only ${pairText(a, b)} adds up to 27.`, `শুধু ${pairText(a, b)}-এর যোগফল 27।`)
        : T(`${pairText(a, b)} adds up to ${a + b}, not 27, so it is not an opposite pair.`, `${pairText(a, b)}-এর যোগফল ${a + b}, 27 নয়, তাই এটি বিপরীত জোড়া নয়।`),
    ];
  }
  return build({
    topic: TOPIC, subtopic: 'opposite_letter', pattern: 'opposite_letter', tags: ['alphabet', 'opposite', framing],
    difficulty, time: difficulty === 1 ? 20 : 35, stem, ...opts, steps,
    shortcut: T('Opposite pairs: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN (sum = 27).', 'বিপরীত জোড়া: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN (যোগফল = 27)।'),
  });
}

// ───────────────────────────── 3. letters_between ─────────────────────────────
const BETWEEN_FRAMINGS = ['count', 'midway', 'count_mixed_ends'];

function lettersBetweenQ(framing = pick(BETWEEN_FRAMINGS)) {
  let stem; let opts; let steps; let difficulty = 2;
  if (framing === 'count') {
    let [a, b] = sample([...Array(26).keys()].map((i) => i + 1), 2).sort((x, y) => x - y);
    if (b - a < 4) return null;
    if (pick([true, false])) [a, b] = [b, a];
    const A = letterAt(a); const B = letterAt(b);
    const d = Math.abs(a - b);
    stem = T(`How many letters are there between ${A} and ${B} in the English alphabet?`, `ইংরেজি বর্ণমালায় ${A} ও ${B}-এর মধ্যে কতগুলি বর্ণ আছে?`);
    opts = mkOpts(d - 1, [
      [d, `${Math.max(a, b)} − ${Math.min(a, b)} = ${d} is the gap; the letters strictly between are one fewer.`, `${Math.max(a, b)} − ${Math.min(a, b)} = ${d} হল ব্যবধান; মাঝের বর্ণ তার চেয়ে একটি কম।`],
      [d + 1, `That counts ${A} and ${B} themselves too.`, `এতে ${A} ও ${B}-কেও গোনা হয়েছে।`],
      [d - 2, 'One letter too few.', 'একটি বর্ণ কম গোনা হয়েছে।'],
    ], [d + 2]);
    steps = [
      T(`${A} = ${a}, ${B} = ${b}.`, `${A}-এর অবস্থান ${a}, ${B}-এর ${b}।`),
      T(`Letters between = ${Math.max(a, b)} − ${Math.min(a, b)} − 1 = ${d - 1}.`, `মাঝের বর্ণ = ${Math.max(a, b)} − ${Math.min(a, b)} − 1 = ${d - 1}।`),
    ];
  } else if (framing === 'midway') {
    difficulty = 3;
    const a = ri(1, 18);
    const b = a + 2 * ri(3, Math.floor((26 - a) / 2));
    if (b > 26) return null;
    const m = (a + b) / 2;
    const [A, B] = [letterAt(a), letterAt(b)];
    stem = T(`Which letter is exactly midway between ${A} and ${B} in the English alphabet?`, `ইংরেজি বর্ণমালায় ${A} ও ${B}-এর ঠিক মাঝখানে কোন বর্ণ আছে?`);
    opts = mkOpts(letterAt(m), [
      [letterAt((b - a) / 2), `${(b - a) / 2} is half the gap (a distance), not a position: add it to ${A}.`, `${(b - a) / 2} হল ব্যবধানের অর্ধেক (দূরত্ব), অবস্থান নয়: এটি ${A}-এর সঙ্গে যোগ করো।`],
      [letterAt(m + 1), 'Off by one letter.', 'এক ঘর সরে গেছে।'],
      [letterAt(m - 1), 'Off by one letter.', 'এক ঘর সরে গেছে।'],
    ], [letterAt(m + 2), letterAt(m - 2)]);
    steps = [
      T(`${A} = ${a}, ${B} = ${b}.`, `${A}-এর অবস্থান ${a}, ${B}-এর ${b}।`),
      T(`Middle position = (${a} + ${b}) ÷ 2 = ${m}, which is ${letterAt(m)}.`, `মাঝের অবস্থান = (${a} + ${b}) ÷ 2 = ${m}, অর্থাৎ ${letterAt(m)}।`),
      T(`Check: ${m - a - 1} letters on each side (${m - a - 1} between ${A} and ${letterAt(m)}, ${b - m - 1} between ${letterAt(m)} and ${B}).`, `যাচাই: দুই দিকেই ${m - a - 1}টি করে বর্ণ (${A} ও ${letterAt(m)}-এর মধ্যে ${m - a - 1}টি, ${letterAt(m)} ও ${B}-এর মধ্যে ${b - m - 1}টি)।`),
    ];
  } else {
    difficulty = 3;
    const k = ri(2, 12);
    const r = ri(2, 12);
    const a = k; const b = 27 - r;
    if (b - a < 5) return null;
    stem = T(
      `How many letters are there between the ${ordEn(k)} letter from the left and the ${ordEn(r)} letter from the right of the English alphabet?`,
      `ইংরেজি বর্ণমালার বাঁ দিক থেকে ${ordBn(k)} বর্ণ ও ডান দিক থেকে ${ordBn(r)} বর্ণের মধ্যে কতগুলি বর্ণ আছে?`,
    );
    opts = mkOpts(b - a - 1, [
      [b - a - 2, `The ${ordEn(r)} letter from the right is the (27 − ${r})th from the left, not the (26 − ${r})th.`, `ডান দিক থেকে ${ordBn(r)} বর্ণ হল বাঁ দিক থেকে (27 − ${r}) তম, (26 − ${r}) তম নয়।`],
      [b - a, 'That is the gap; the letters strictly between are one fewer.', 'ওটা ব্যবধান; মাঝের বর্ণ তার চেয়ে একটি কম।'],
      [b - a + 1, 'That counts the two letters themselves too.', 'এতে দুটি বর্ণকেও গোনা হয়েছে।'],
    ], countFill(b - a - 1));
    steps = [
      T(`${ordEn(k)} from the left = ${letterAt(a)} (${a}). ${ordEn(r)} from the right = 27 − ${r} = ${b} = ${letterAt(b)}.`, `বাঁ দিক থেকে ${ordBn(k)} = ${letterAt(a)} (${a})। ডান দিক থেকে ${ordBn(r)} = 27 − ${r} = ${b} = ${letterAt(b)}।`),
      T(`Letters between = ${b} − ${a} − 1 = ${b - a - 1}.`, `মাঝের বর্ণ = ${b} − ${a} − 1 = ${b - a - 1}।`),
    ];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'letters_between', pattern: 'letters_between', tags: ['alphabet', 'between', framing],
    difficulty, time: difficulty === 2 ? 30 : 45, stem, ...opts, steps,
    shortcut: T('Letters between two letters = (bigger position − smaller position) − 1. Midway letter = (sum of positions) ÷ 2.', 'দুটি বর্ণের মধ্যে বর্ণ = (বড়ো অবস্থান − ছোটো অবস্থান) − 1। মাঝের বর্ণ = (অবস্থানের যোগফল) ÷ 2।'),
  });
}

// ───────────────────────────── 4. nth_from_end ─────────────────────────────
const NTH_FRAMINGS = ['normal', 'normal', 'reversed', 'odd_only', 'first_half_reversed', 'second_half_reversed'];
const ARR_TEXT = {
  normal: null,
  reversed: T('If the English alphabet is written in reverse order (Z to A)', 'ইংরেজি বর্ণমালাকে উল্টো ক্রমে (Z থেকে A) লিখলে'),
  odd_only: T('If every second letter of the English alphabet is removed, starting with B (so A, C, E, ..., Y are left)', 'ইংরেজি বর্ণমালা থেকে B দিয়ে শুরু করে একটি করে বর্ণ বাদ দিলে (অর্থাৎ A, C, E, ..., Y থাকে)'),
  first_half_reversed: T('If the first half of the English alphabet (A to M) is written in reverse order', 'ইংরেজি বর্ণমালার প্রথম অর্ধেক (A থেকে M) উল্টো ক্রমে লিখলে'),
  second_half_reversed: T('If the second half of the English alphabet (N to Z) is written in reverse order', 'ইংরেজি বর্ণমালার দ্বিতীয় অর্ধেক (N থেকে Z) উল্টো ক্রমে লিখলে'),
};
const SIDE = { left: T('left', 'বাঁ'), right: T('right', 'ডান') };

function nthFromEnd(framing = pick(NTH_FRAMINGS)) {
  const arr = ARRANGEMENTS[framing].list();
  const len = arr.length;
  const from = pick(['left', 'right']);
  const dir = pick(['left', 'right']);
  const k = ri(3, len - 2);
  const m = ri(2, Math.min(10, len - 3));
  const at = nthIndex(len, from, k, dir, m);
  if (!at) return null;
  const ans = arr[at.target];
  const step = dir === 'right' ? 1 : -1;
  const hints = [
    [arr[at.target - step], 'The starting letter itself was counted as the 1st step.', 'যে বর্ণ থেকে শুরু, সেটিকেই প্রথম ধাপ হিসেবে গোনা হয়েছে।'],
    [arr[at.start - step * m], `That moves ${m} places the wrong way (to the ${dir === 'right' ? 'left' : 'right'}).`, `এতে ${m} ঘর উল্টো দিকে (${dir === 'right' ? 'বাঁ' : 'ডান'} দিকে) সরানো হয়েছে।`],
  ];
  const otherEnd = nthIndex(len, from === 'left' ? 'right' : 'left', k, dir, m);
  if (otherEnd) hints.push([arr[otherEnd.target], `That counts the ${ordEn(k)} letter from the wrong end.`, `এতে ${ordBn(k)} বর্ণটি ভুল প্রান্ত থেকে গোনা হয়েছে।`]);
  if (framing !== 'normal') {
    const plain = nthIndex(26, from, k, dir, m);
    if (plain) hints.unshift([AZ[plain.target], 'That uses the normal A–Z order; the question changes the order first.', 'এতে সাধারণ A–Z ক্রম নেওয়া হয়েছে; প্রশ্নে আগে ক্রম বদলানো হয়েছে।']);
  }
  const opts = mkOpts(ans, hints.slice(0, 3), [arr[at.target + 1], arr[at.target - 1], arr[at.target + 2], arr[at.target - 2]]);
  if (!opts) return null;

  const q = T(
    `which letter will be the ${ordEn(m)} to the ${dir} of the ${ordEn(k)} letter from the ${from} end?`,
    `${SIDE[from].bn} দিক থেকে ${ordBn(k)} বর্ণের ${SIDE[dir].bn} দিকে ${ordBn(m)} বর্ণ কোনটি হবে?`,
  );
  const stem = framing === 'normal'
    ? T(
      `Which letter is the ${ordEn(m)} to the ${dir} of the ${ordEn(k)} letter from the ${from} end of the English alphabet?`,
      `ইংরেজি বর্ণমালার ${SIDE[from].bn} দিক থেকে ${ordBn(k)} বর্ণের ${SIDE[dir].bn} দিকে ${ordBn(m)} বর্ণ কোনটি?`,
    )
    : T(`${ARR_TEXT[framing].en}, ${q.en}`, `${ARR_TEXT[framing].bn}, ${q.bn}`);

  // Steps: positions counted from the left of the (new) arrangement.
  const sPos = at.start + 1; const tPos = at.target + 1;
  const steps = [];
  if (framing !== 'normal') steps.push(T(`New order: ${arr.join(' ')}.`, `নতুন ক্রম: ${arr.join(' ')}।`));
  steps.push(from === 'left'
    ? T(`The ${ordEn(k)} letter from the left is ${arr[at.start]}.`, `বাঁ দিক থেকে ${ordBn(k)} বর্ণ হল ${arr[at.start]}।`)
    : T(`The ${ordEn(k)} letter from the right is ${len + 1} − ${k} = ${ordEn(sPos)} from the left, which is ${arr[at.start]}.`, `ডান দিক থেকে ${ordBn(k)} বর্ণ = বাঁ দিক থেকে ${len + 1} − ${k} = ${ordBn(sPos)}, অর্থাৎ ${arr[at.start]}।`));
  steps.push(T(
    `Move ${m} to the ${dir}: position ${sPos} ${dir === 'right' ? '+' : '−'} ${m} = ${tPos}, which is ${ans}.`,
    `${SIDE[dir].bn} দিকে ${m} ঘর সরো: অবস্থান ${sPos} ${dir === 'right' ? '+' : '−'} ${m} = ${tPos}, অর্থাৎ ${ans}।`,
  ));
  const away = (from === 'left') === (dir === 'right');
  const fromEnd = away ? k + m : k - m;
  return build({
    topic: TOPIC, subtopic: 'nth_from_end', pattern: 'nth_from_end', tags: ['alphabet', 'nth_letter', framing],
    difficulty: framing === 'normal' ? 3 : framing === 'reversed' || framing === 'odd_only' ? 4 : 5,
    time: framing === 'normal' ? 40 : 60,
    stem, ...opts, steps,
    shortcut: T(
      `Directions "${from}" and "${dir}" are ${away ? 'different, so add' : 'the same, so subtract'}: ${away ? `${k} + ${m}` : `${k} − ${m}`} = ${ordEn(fromEnd)} from the ${from} end${framing === 'normal' ? ` = ${ans}` : ' of the new order'}.`,
      `"${SIDE[from].bn}" ও "${SIDE[dir].bn}" ${away ? 'আলাদা দিক, তাই যোগ' : 'একই দিক, তাই বিয়োগ'}: ${away ? `${k} + ${m}` : `${k} − ${m}`} = ${SIDE[from].bn} দিক থেকে ${ordBn(fromEnd)}${framing === 'normal' ? ` = ${ans}` : ' (নতুন ক্রমে)'}।`,
    ),
  });
}

// ───────────────────────────── 5. dictionary_order ─────────────────────────────
const DICT_FRAMINGS = ['sequence_easy', 'sequence_hard', 'which_position'];
const lcp = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
/** Why `a` comes before `b`, letter by letter. */
function whyBefore(a, b) {
  const i = lcp(a, b);
  if (i === a.length) return T(`${a} comes before ${b}: ${b} starts with ${a} and is longer, so the shorter word comes first.`, `${a}, ${b}-এর আগে আসে: ${b} শব্দটি ${a} দিয়েই শুরু এবং বেশি লম্বা, তাই ছোটো শব্দটি আগে।`);
  if (i === 0) return T(`${a} comes before ${b}: their first letters are ${a[0]} and ${b[0]}, and ${a[0]} comes first in the alphabet.`, `${a}, ${b}-এর আগে আসে: প্রথম বর্ণ ${a[0]} ও ${b[0]}, আর বর্ণমালায় ${a[0]} আগে।`);
  return T(
    `${a} comes before ${b}: the first ${i === 1 ? 'letter is' : `${i} letters are`} the same (${a.slice(0, i)}); the next letters are ${a[i]} and ${b[i]}, and ${a[i]} comes first.`,
    `${a}, ${b}-এর আগে আসে: ${i === 1 ? 'প্রথম বর্ণ' : `প্রথম ${i}টি বর্ণ`} একই (${a.slice(0, i)}); তার পরের বর্ণ ${a[i]} ও ${b[i]}, আর বর্ণমালায় ${a[i]} আগে।`,
  );
}

function dictionaryOrder(framing = pick(DICT_FRAMINGS)) {
  let words;
  if (framing === 'sequence_easy') {
    const pool = shuffle(COMMON.filter((w) => w.length >= 4));
    const firsts = new Set(); words = [];
    for (const w of pool) { if (!firsts.has(w[0])) { firsts.add(w[0]); words.push(w); } if (words.length === 4) break; }
    // make two of them share the first letter so the second letter matters
    const extra = pool.find((w) => w[0] === words[0][0] && w !== words[0]);
    if (!extra) return null;
    words[3] = extra;
  } else {
    words = sample(pick(DICT_GROUPS), 5);
  }
  const sorted = dictSort(words);
  const numbered = (lang) => words.map((w, i) => `${i + 1}. ${w}`).join('\n');
  const seq = (order) => order.map((w) => words.indexOf(w) + 1).join(', ');
  const tight = sorted.slice(1).map((w, i) => [i, lcp(sorted[i], w)]).sort((x, y) => y[1] - x[1]);
  const steps = [
    T('Compare words letter by letter from the left; the first letter that differs decides. If one word is the start of the other, the shorter word comes first.', 'শব্দগুলি বাঁ দিক থেকে বর্ণ ধরে ধরে তুলনা করো; প্রথম যে বর্ণে অমিল, সেটিই ক্রম ঠিক করে। একটি শব্দ অন্যটির শুরুর অংশ হলে ছোটো শব্দটি আগে আসে।'),
    whyBefore(sorted[tight[0][0]], sorted[tight[0][0] + 1]),
    T(`Dictionary order: ${sorted.map((w) => `${w} (${words.indexOf(w) + 1})`).join(', ')}.`, `অভিধানের ক্রম: ${sorted.map((w) => `${w} (${words.indexOf(w) + 1})`).join(', ')}।`),
  ];
  let stem; let opts; let difficulty;
  if (framing === 'which_position') {
    difficulty = 3;
    const pIdx = ri(1, words.length - 1); // 2nd..last
    const isLast = pIdx === words.length - 1;
    const posEn = isLast ? 'last' : ordEn(pIdx + 1);
    const posBn = isLast ? 'শেষে' : `${ordBn(pIdx + 1)} স্থানে`;
    stem = T(
      `If the following words are arranged in the order in which they appear in an English dictionary, which word will come ${posEn}?\n\n${numbered('en')}`,
      `নীচের শব্দগুলিকে ইংরেজি অভিধানের ক্রমে সাজালে কোন শব্দটি ${posBn} আসবে?\n\n${numbered('bn')}`,
    );
    const ans = sorted[pIdx];
    opts = mkOpts(ans, [
      [sorted[pIdx - 1], 'That is one place too early in the order.', 'ওটা ক্রমে এক ধাপ আগের শব্দ।'],
      [sorted[pIdx + 1], 'That is one place too late in the order.', 'ওটা ক্রমে এক ধাপ পরের শব্দ।'],
      [words[pIdx], `${words[pIdx]} is ${ordEn(pIdx + 1)} in the given list, not in dictionary order.`, `${words[pIdx]} দেওয়া তালিকায় ${ordBn(pIdx + 1)}, অভিধানের ক্রমে নয়।`],
    ], words);
  } else {
    difficulty = framing === 'sequence_easy' ? 2 : 3;
    stem = T(
      `Arrange the following words in the order in which they appear in an English dictionary:\n\n${numbered('en')}`,
      `নীচের শব্দগুলিকে ইংরেজি অভিধানের ক্রমে সাজাও:\n\n${numbered('bn')}`,
    );
    const swapAt = (i) => { const o = sorted.slice(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; return o; };
    const byLen = sorted.slice().sort((x, y) => x.length - y.length || (x < y ? -1 : 1));
    const hints = [
      [seq(swapAt(tight[0][0])), `${whyBefore(sorted[tight[0][0]], sorted[tight[0][0] + 1]).en}`, `${whyBefore(sorted[tight[0][0]], sorted[tight[0][0] + 1]).bn}`],
      [seq(byLen), 'Dictionary order does not depend on word length.', 'অভিধানের ক্রম শব্দের দৈর্ঘ্যের ওপর নির্ভর করে না।'],
      [seq(swapAt(tight[1][0])), `${whyBefore(sorted[tight[1][0]], sorted[tight[1][0] + 1]).en}`, `${whyBefore(sorted[tight[1][0]], sorted[tight[1][0] + 1]).bn}`],
      [seq(sorted.slice().reverse()), 'That is the reverse of dictionary order.', 'ওটা অভিধানের ক্রমের ঠিক উল্টো।'],
    ];
    opts = mkOpts(seq(sorted), hints, [seq(swapAt(tight[2] ? tight[2][0] : 0)), seq(words)]);
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'dictionary_order', pattern: 'dictionary_order', tags: ['alphabet', 'dictionary', framing],
    difficulty, time: difficulty === 2 ? 40 : 60, stem, ...opts, steps,
    shortcut: T('Group words by first letter, then by second letter, and so on; only compare where they first differ.', 'প্রথমে প্রথম বর্ণ ধরে দল করো, তারপর দ্বিতীয় বর্ণ, এভাবে চলো; কেবল প্রথম অমিলের জায়গায় তুলনা করো।'),
  });
}

// ───────────────────────────── 6. word_formation ─────────────────────────────
const FORM_FRAMINGS = ['can', 'cannot'];
const TIMES_EN = ['', 'once', 'twice', 'three times'];
const TIMES_BN = ['', 'একবার', 'দুবার', 'তিনবার'];
function shortText(source, word) {
  const s = shortage(source, word)[0];
  if (!s) return null;
  if (s.have === 0) return T(`${word}: there is no ${s.letter} in ${source}.`, `${word}: ${source}-এ কোনো ${s.letter} নেই।`);
  return T(`${word}: needs ${NUM_EN[s.need]} ${s.letter}'s, but ${source} has ${s.letter} only ${TIMES_EN[s.have]}.`, `${word}: ${NUM_BN[s.need]} ${s.letter} লাগবে, কিন্তু ${source}-এ ${s.letter} আছে মাত্র ${TIMES_BN[s.have]}।`);
}

function wordFormation(framing = pick(FORM_FRAMINGS)) {
  const source = pick(SOURCES);
  const cands = COMMON.filter((w) => w.length >= 4 && w.length <= 6);
  const yes = shuffle(cands.filter((w) => canForm(source, w)));
  // realistic "no": short of exactly one letter by one
  const no = shuffle(cands.filter((w) => { const s = shortage(source, w); return s.length === 1 && s[0].need - s[0].have === 1; }));
  const want = framing === 'can';
  const [good, bad] = want ? [yes, no] : [no, yes];
  if (good.length < 1 || bad.length < 3) return null;
  const ans = good[0];
  const others = bad.slice(0, 3);
  const all = [ans, ...others];
  if (all.filter((w) => canForm(source, w) === want).length !== 1) return null;
  const opts = mkOpts(ans, others.map((w) => (want
    ? [w, shortText(source, w).en, shortText(source, w).bn]
    : [w, `${w} CAN be formed: every letter it needs is in ${source}.`, `${w} গঠন করা যায়: এর প্রতিটি বর্ণ ${source}-এ আছে।`])));
  if (!opts) return null;
  const okText = (w) => T(`${w}: every letter is available in ${source}.`, `${w}: প্রতিটি বর্ণ ${source}-এ আছে।`);
  const notOk = all.filter((w) => !canForm(source, w));
  const steps = [
    T(`Letters of ${source}: ${[...letterCounts(source)].map(([c, n]) => (n > 1 ? `${c}×${n}` : c)).join(', ')}.`, `${source}-এর বর্ণ: ${[...letterCounts(source)].map(([c, n]) => (n > 1 ? `${c}×${n}` : c)).join(', ')}।`),
    ...notOk.map((w) => shortText(source, w)),
    want ? okText(ans) : T(`The other three can all be formed, so the answer is ${ans}.`, `বাকি তিনটি শব্দই গঠন করা যায়, তাই উত্তর ${ans}।`),
  ];
  const stem = want
    ? T(`Which of the following words can be formed using the letters of the word ${source}? (Each letter may be used only as many times as it appears in ${source}.)`, `${source} শব্দের বর্ণগুলি দিয়ে নীচের কোন শব্দটি গঠন করা যায়? (প্রতিটি বর্ণ ${source}-এ যতবার আছে, ততবারই ব্যবহার করা যাবে।)`)
    : T(`Which of the following words CANNOT be formed using the letters of the word ${source}? (Each letter may be used only as many times as it appears in ${source}.)`, `${source} শব্দের বর্ণগুলি দিয়ে নীচের কোন শব্দটি গঠন করা যায় না? (প্রতিটি বর্ণ ${source}-এ যতবার আছে, ততবারই ব্যবহার করা যাবে।)`);
  return build({
    topic: TOPIC, subtopic: 'word_formation', pattern: 'word_formation', tags: ['alphabet', 'word_formation', framing],
    difficulty: 3, time: 45, stem, ...opts, steps,
    shortcut: T('Check each option for a letter that is missing from the given word, or used more times than it appears there.', 'প্রতিটি বিকল্পে দেখো: কোনো বর্ণ দেওয়া শব্দে নেই কি না, বা সেখানে যতবার আছে তার চেয়ে বেশিবার লাগছে কি না।'),
  });
}

// ───────────────────────────── 7. letter_pairs ─────────────────────────────
function letterPairsQ() {
  const word = pick(PAIR_WORDS);
  const r = letterPairs(word);
  if (r.total < 1 || r.total > 7) return null;
  const opts = mkOpts(r.total, [
    [r.forward !== r.total ? r.forward : null, 'That counts only the forward pairs; backward pairs count too.', 'এতে কেবল সামনের দিকের জোড়া গোনা হয়েছে; পিছনের দিকের জোড়াও গুনতে হবে।'],
    [r.backward !== r.total ? r.backward : null, 'That counts only the backward pairs; forward pairs count too.', 'এতে কেবল পিছনের দিকের জোড়া গোনা হয়েছে; সামনের দিকের জোড়াও গুনতে হবে।'],
    [r.total + 1, null, null],
  ], countFill(r.total));
  if (!opts) return null;
  const list = r.pairs.map((p) => `${p.a}${p.b} (${posOf(p.a)}, ${posOf(p.b)}; ${p.j - p.i - 1} between)`).join(', ');
  const listBn = r.pairs.map((p) => `${p.a}${p.b} (${posOf(p.a)}, ${posOf(p.b)}; মাঝে ${p.j - p.i - 1}টি)`).join(', ');
  return build({
    topic: TOPIC, subtopic: 'letter_pairs', pattern: 'letter_pairs', tags: ['alphabet', 'letter_pairs'],
    difficulty: word.length <= 6 ? 4 : 5, time: word.length <= 6 ? 60 : 90,
    stem: T(
      `How many pairs of letters are there in the word ${word}, each of which has as many letters between them in the word as in the English alphabet? (Count pairs in both forward and backward directions.)`,
      `${word} শব্দে এমন কতগুলি বর্ণ-জোড়া আছে, যাদের মাঝে শব্দে যতগুলি বর্ণ আছে, ইংরেজি বর্ণমালাতেও ঠিক ততগুলি বর্ণ আছে? (সামনে ও পিছনে, দুই দিকের জোড়াই গুনবে।)`,
    ),
    ...opts,
    steps: [
      T(`Write each letter's position: ${[...word].map((c) => `${c}${posOf(c)}`).join(' ')}.`, `প্রতিটি বর্ণের অবস্থান লেখো: ${[...word].map((c) => `${c}${posOf(c)}`).join(' ')}।`),
      T('A pair works when the difference of positions equals how far apart the two letters are in the word.', 'অবস্থানের পার্থক্য যদি শব্দে দুটি বর্ণের দূরত্বের সমান হয়, তবে জোড়াটি গোনা হবে।'),
      T(`Pairs found: ${list}.`, `পাওয়া জোড়া: ${listBn}।`),
      T(`Total = ${r.total} (${r.forward} forward, ${r.backward} backward).`, `মোট = ${r.total}টি (সামনের দিকে ${r.forward}টি, পিছনের দিকে ${r.backward}টি)।`),
    ],
    shortcut: T('Take each letter in turn and compare it only with the letters after it: first neighbour must differ by 1, the next by 2, and so on.', 'প্রতিটি বর্ণ নিয়ে কেবল তার পরের বর্ণগুলির সঙ্গে তুলনা করো: ঠিক পাশেরটির সঙ্গে পার্থক্য 1, তার পরেরটির সঙ্গে 2, এভাবে।'),
  });
}

// ───────────────────────────── 8. sequence_counting ─────────────────────────────
const SYMBOLS = ['@', '#', '%', '&', '©', '★', '↑'];
const KIND = {
  consonant: T('consonant', 'ব্যঞ্জনবর্ণ'), vowel: T('vowel', 'স্বরবর্ণ'), letter: T('letter', 'বর্ণ'),
  number: T('number', 'সংখ্যা'), symbol: T('symbol', 'চিহ্ন'),
};
const PLURAL = { consonant: 'consonants', vowel: 'vowels', letter: 'letters', number: 'numbers', symbol: 'symbols' };
const COUNT_CONDS = [
  { what: 'consonant', before: null, after: 'number', d: 3 },
  { what: 'number', before: 'symbol', after: null, d: 3 },
  { what: 'vowel', before: null, after: 'consonant', d: 3 },
  { what: 'symbol', before: 'number', after: 'letter', d: 4 },
  { what: 'number', before: 'consonant', after: 'symbol', d: 4 },
  { what: 'consonant', before: 'symbol', after: 'number', d: 5 },
];
const SEQ_FRAMINGS = ['count', 'count', 'count', 'element', 'element_removed'];

function makeSeq(len) {
  const seq = [];
  while (seq.length < len) {
    const r = Math.floor(ri(0, 99));
    let c;
    if (r < 30) c = AZ[ri(0, 25)];
    else if (r < 45) c = pick([...VOWELS]);
    else if (r < 72) c = String(ri(1, 9));
    else c = pick(SYMBOLS);
    if (seq.length === 0 && kindOf(c) === 'symbol') continue; // never start a line with # (Markdown heading)
    if (seq[seq.length - 1] === c) continue;
    seq.push(c);
  }
  return seq;
}

function condText(c) {
  const parts = [];
  const partsBn = [];
  if (c.before) { parts.push(`immediately preceded by a ${KIND[c.before].en}`); partsBn.push(`ঠিক আগে একটি ${KIND[c.before].bn}`); }
  if (c.after) { parts.push(`immediately followed by a ${KIND[c.after].en}`); partsBn.push(`ঠিক পরে একটি ${KIND[c.after].bn}`); }
  return T(
    `How many ${PLURAL[c.what]} are there in the arrangement, each of which is ${parts.join(' and ')}?`,
    `এই বিন্যাসে এমন কতগুলি ${KIND[c.what].bn} আছে, যাদের ${partsBn.join(' এবং ')} আছে?`,
  );
}

function sequenceCounting(framing = pick(SEQ_FRAMINGS)) {
  const seq = makeSeq(ri(18, 22));
  const line = seq.join(' ');
  const intro = T(`Study the following arrangement carefully and answer the question.\n\n${line}\n\n`, `নীচের বিন্যাসটি মন দিয়ে দেখো এবং প্রশ্নের উত্তর দাও।\n\n${line}\n\n`);
  let q; let opts; let steps; let difficulty; let subtopic = 'sequence_counting';
  if (framing === 'count') {
    const c = pick(COUNT_CONDS);
    const hit = seqMatches(seq, c.what, c.before, c.after);
    if (hit.length < 1 || hit.length > 6) return null;
    const swapped = seqMatches(seq, c.what, c.after, c.before).length;
    const hints = [[swapped, '"Preceded by" (just before) and "followed by" (just after) were mixed up.', '"ঠিক আগে" আর "ঠিক পরে" গুলিয়ে ফেলা হয়েছে।']];
    if (c.before && c.after) {
      hints.push([seqMatches(seq, c.what, c.before, null).length, 'Only the first condition was checked; both must hold.', 'কেবল প্রথম শর্তটি দেখা হয়েছে; দুটি শর্তই মানতে হবে।']);
      hints.push([seqMatches(seq, c.what, null, c.after).length, 'Only the second condition was checked; both must hold.', 'কেবল দ্বিতীয় শর্তটি দেখা হয়েছে; দুটি শর্তই মানতে হবে।']);
    } else if (c.what === 'consonant' || c.what === 'vowel') {
      hints.push([seqMatches(seq, 'letter', c.before, c.after).length, `That counts every letter; only ${PLURAL[c.what]} are asked for.`, `এতে সব বর্ণ গোনা হয়েছে; শুধু ${KIND[c.what].bn} চাওয়া হয়েছে।`]);
    }
    opts = mkOpts(hit.length, hints, countFill(hit.length));
    q = condText(c);
    difficulty = c.d;
    const show = hit.map((i) => [c.before ? seq[i - 1] : '', seq[i], c.after ? seq[i + 1] : ''].filter(Boolean).join(' ')).join(';  ');
    steps = [
      T('Vowels are A, E, I, O, U; every other letter is a consonant. Digits are numbers; the rest are symbols.', 'A, E, I, O, U স্বরবর্ণ; বাকি সব বর্ণ ব্যঞ্জনবর্ণ। অঙ্কগুলি সংখ্যা; বাকিগুলি চিহ্ন।'),
      T(`Check every ${KIND[c.what].en} and its neighbours. Matches: ${show}.`, `প্রতিটি ${KIND[c.what].bn} ও তার পাশের উপাদানগুলি দেখো। মিলেছে: ${show}।`),
      T(`So there ${hit.length === 1 ? 'is' : 'are'} ${hit.length}.`, `তাই উত্তর ${hit.length}টি।`),
    ];
  } else if (framing === 'element') {
    const len = seq.length;
    const from = pick(['left', 'right']);
    const dir = pick(['left', 'right']);
    const k = ri(4, len - 3);
    const m = ri(3, 8);
    const at = nthIndex(len, from, k, dir, m);
    if (!at) return null;
    const step = dir === 'right' ? 1 : -1;
    const other = nthIndex(len, from === 'left' ? 'right' : 'left', k, dir, m);
    opts = mkOpts(seq[at.target], [
      [seq[at.target - step], 'The starting element itself was counted as the 1st step.', 'যে উপাদান থেকে শুরু, সেটিকেই প্রথম ধাপ হিসেবে গোনা হয়েছে।'],
      [seq[at.start - step * m], 'That moves the wrong way.', 'এতে উল্টো দিকে সরানো হয়েছে।'],
      [other ? seq[other.target] : null, `That counts the ${ordEn(k)} element from the wrong end.`, `এতে ${ordBn(k)} উপাদানটি ভুল প্রান্ত থেকে গোনা হয়েছে।`],
    ], [seq[at.target + 1], seq[at.target - 1], seq[at.target + 2], seq[at.target - 2], seq[at.start]]);
    q = T(
      `Which element is the ${ordEn(m)} to the ${dir} of the ${ordEn(k)} element from the ${from} end of the above arrangement?`,
      `ওপরের বিন্যাসে ${SIDE[from].bn} প্রান্ত থেকে ${ordBn(k)} উপাদানের ${SIDE[dir].bn} দিকে ${ordBn(m)} উপাদান কোনটি?`,
    );
    difficulty = 4;
    subtopic = 'sequence_position';
    const away = (from === 'left') === (dir === 'right');
    steps = [
      T(`There are ${len} elements. The ${ordEn(k)} from the ${from} is ${seq[at.start]} (position ${at.start + 1} from the left).`, `মোট ${len}টি উপাদান। ${SIDE[from].bn} দিক থেকে ${ordBn(k)} হল ${seq[at.start]} (বাঁ দিক থেকে অবস্থান ${at.start + 1})।`),
      T(`Rule: ${away ? `${k} + ${m}` : `${k} − ${m}`} = ${away ? k + m : k - m}th from the ${from} end, which is ${seq[at.target]}.`, `নিয়ম: ${away ? `${k} + ${m}` : `${k} − ${m}`} = ${SIDE[from].bn} প্রান্ত থেকে ${ordBn(away ? k + m : k - m)}, অর্থাৎ ${seq[at.target]}।`),
    ];
  } else {
    const kept = seq.filter((c) => kindOf(c) !== 'symbol');
    const from = pick(['left', 'right']);
    const k = ri(3, kept.length - 2);
    const at = nthIndex(kept.length, from, k, 'right', 0);
    const orig = nthIndex(seq.length, from, k, 'right', 0);
    if (!at || !orig) return null;
    opts = mkOpts(kept[at.start], [
      [kindOf(seq[orig.start]) === 'symbol' ? null : seq[orig.start], 'That counts in the original arrangement, before removing the symbols.', 'এতে চিহ্ন বাদ দেওয়ার আগের বিন্যাসে গোনা হয়েছে।'],
      [kept[at.start + 1], 'Off by one element.', 'এক ঘর সরে গেছে।'],
      [kept[at.start - 1], 'Off by one element.', 'এক ঘর সরে গেছে।'],
    ], [kept[at.start + 2], kept[at.start - 2]]);
    q = T(
      `If all the symbols are removed from the above arrangement, which element will be the ${ordEn(k)} from the ${from} end?`,
      `ওপরের বিন্যাস থেকে সব চিহ্ন বাদ দিলে ${SIDE[from].bn} প্রান্ত থেকে ${ordBn(k)} উপাদান কোনটি হবে?`,
    );
    difficulty = 5;
    subtopic = 'sequence_position';
    steps = [
      T(`Without the symbols: ${kept.join(' ')} (${kept.length} elements).`, `চিহ্ন বাদ দিলে: ${kept.join(' ')} (${kept.length}টি উপাদান)।`),
      T(`The ${ordEn(k)} from the ${from} end of this new line is ${kept[at.start]}.`, `এই নতুন সারির ${SIDE[from].bn} প্রান্ত থেকে ${ordBn(k)} উপাদান হল ${kept[at.start]}।`),
    ];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic, pattern: 'sequence_counting', tags: ['alphabet', 'letter_number_symbol', framing],
    difficulty, time: difficulty === 3 ? 60 : 75,
    stem: T(`${intro.en}${q.en}`, `${intro.bn}${q.bn}`), ...opts, steps,
    shortcut: T('Move your pencil along the line once, ticking only the elements of the asked kind, then look at the neighbour on the side asked about.', 'পেনসিল দিয়ে সারিটি একবারই পড়ো, শুধু চাওয়া ধরনের উপাদানে দাগ দাও, তারপর প্রশ্নে বলা দিকের পাশেরটি দেখো।'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = {
  letterPosition, oppositeLetter, lettersBetween: lettersBetweenQ, nthFromEnd,
  dictionaryOrder, wordFormation, letterPairs: letterPairsQ, sequenceCounting,
};
/** Retry a generator a few times so one call nearly always returns a question. */
const retry = (fn) => () => { for (let i = 0; i < 30; i++) { const q = fn(); if (q) return q; } return null; };

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: Object.values(GENERATORS).map(retry) }],
  GENERATORS,
  FRAMINGS: { letterPosition: POSITION_FRAMINGS, oppositeLetter: OPPOSITE_FRAMINGS, lettersBetween: BETWEEN_FRAMINGS, nthFromEnd: NTH_FRAMINGS, dictionaryOrder: DICT_FRAMINGS, wordFormation: FORM_FRAMINGS, sequenceCounting: SEQ_FRAMINGS },
  _internal: { AZ, posOf, letterAt, ordEn, ordBn, ARRANGEMENTS, nthIndex, lettersBetween, dictSort, shortage, canForm, letterPairs, kindOf, seqMatches, COMMON, SOURCES, DICT_GROUPS, PAIR_WORDS },
};
