'use strict';

/**
 * Reasoning: Calendar. Every answer is re-derived from the English question text
 * alone, by a method different from the generator's (which counts odd days): here
 * weekdays come from JavaScript Date in UTC, "today" is tried on each day of a real
 * week, month and puzzle questions are tried on every real month of a 28-year cycle,
 * and spans are walked one day at a time. The keyed option must be the only match.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_calendar');
const patternsDoc = require('../db/patterns/reasoning/calendar');
const set = require('../db/question_sets/reasoning/calendar.json');

const BN = /[ঀ-৿]/;
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const D = `(${DAY.join('|')})`;
const M = `(${MONTH.join('|')})`;
const DATE = `(\\d+) ${M} (\\d+)`;
const ORD = `(\\d+)(?:st|nd|rd|th)`;
const NTH = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5 };
const MS = 86400000;

const utc = (y, m, d) => Date.UTC(y, m - 1, d);
const dow = (t) => new Date(t).getUTCDay();
const weekdayOf = (y, m, d) => dow(utc(y, m, d));
const lengthOf = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const leap = (y) => new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1;
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const walk = (from, to) => { let n = 0; for (let t = from; t < to; t += MS) n++; return n; };
const ord = (n) => { const s = n % 100; return s >= 11 && s <= 13 ? `${n}th` : `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'}`; };

function only(values, what) {
  const u = [...new Set(values)];
  assert.equal(u.length, 1, `${what}: expected one answer, got ${u.slice(0, 8)}`);
  return u[0];
}
/** A calendar as the list of weekdays of its 1st of each month plus its length. */
const calendarOf = (y) => `${range(1, 12).map((m) => `${weekdayOf(y, m, 1)}/${lengthOf(y, m)}`)}`;
/** Every real month of a full 28-year cycle. */
const MONTHS_28 = range(2001, 2028).flatMap((y) => range(1, 12).map((m) => ({ y, m, len: lengthOf(y, m), first: weekdayOf(y, m, 1) })));
const datesOn = (mo, w) => range(1, mo.len).filter((d) => weekdayOf(mo.y, mo.m, d) === w);

// ── days relative to today ──
const OFFSET = { 'the day before yesterday': -2, yesterday: -1, today: 0, tomorrow: 1, 'the day after tomorrow': 2 };
const ANCHOR = { 'Today is': 0, 'Yesterday was': -1, 'Tomorrow is': 1, 'The day before yesterday was': -2, 'The day after tomorrow is': 2 };
/** Try each day of a real week as "today" and keep those where the clue holds. */
function relative(clueOffset, clueDay, targetOffset) {
  const base = utc(2023, 1, 1);
  return only(range(0, 6).map((i) => base + i * MS).filter((t) => dow(t + clueOffset * MS) === clueDay).map((t) => DAY[dow(t + targetOffset * MS)]), 'relative');
}
function solveDays(s) {
  let m;
  if ((m = new RegExp(`^The first day of .+ is a ${D}\\. It runs every day without a break\\. On which day of the week is its ${ORD} day\\?$`).exec(s))) {
    return relative(0, DAY.indexOf(m[1]), Number(m[2]) - 1);
  }
  if ((m = new RegExp(`^It will be ${D} (\\d+) days after tomorrow\\. What day was it (\\d+) days before yesterday\\?$`).exec(s))) {
    return relative(1 + Number(m[2]), DAY.indexOf(m[1]), -1 - Number(m[3]));
  }
  m = new RegExp(`^(${Object.keys(ANCHOR).join('|')}) ${D}\\. (.+)$`).exec(s);
  assert.ok(m, `unparsed: ${s}`);
  const [, anchor, day, question] = m;
  let q; let target;
  if ((q = /^What day of the week was it (\d+) days ago(?:, counted from today)?\?$/.exec(question))) target = -Number(q[1]);
  else if ((q = /^What day of the week will it be (\d+) days from today\?$/.exec(question))) target = Number(q[1]);
  else if ((q = /^What day (?:will it be|was it) (the day after tomorrow|the day before yesterday|tomorrow|yesterday)\?$/.exec(question))) target = OFFSET[q[1]];
  else if ((q = /^What day (?:will it be|was it) (\d+) days (before|after) (.+)\?$/.exec(question))) target = OFFSET[q[3]] + (q[2] === 'after' ? 1 : -1) * Number(q[1]);
  assert.ok(q && Number.isInteger(target), `unparsed: ${s}`);
  return relative(ANCHOR[anchor], DAY.indexOf(day), target);
}

// ── one date from another, and a date alone ──
const toT = (d, mon, y) => utc(Number(y), MONTH.indexOf(mon) + 1, Number(d));
function solveFromDate(s) {
  const m = new RegExp(`${DATE} is a ${D}\\b.*?(?:is|does|for) ${DATE}(?: fall)?\\?$`).exec(s);
  assert.ok(m, `unparsed: ${s}`);
  const a = toT(m[1], m[2], m[3]);
  const b = toT(m[5], m[6], m[7]);
  assert.equal(DAY[dow(a)], m[4], `the given day is wrong: ${s}`);
  return DAY[dow(b)];
}
function solveDate(s) {
  const forms = [
    `^What day of the week is ${DATE}\\?$`, `^On which day of the week does ${DATE} fall\\?$`,
    `^A document is dated ${DATE}\\. Which day of the week was that date\\?$`,
    `^\\w+ writes the date ${DATE} in a notebook\\. What is the day of the week on that date\\?$`,
  ];
  const m = forms.map((f) => new RegExp(f).exec(s)).find(Boolean);
  assert.ok(m, `unparsed: ${s}`);
  return DAY[dow(toT(m[1], m[2], m[3]))];
}

// ── leap years and odd days ──
function solveLeap(s, options) {
  let m;
  if ((m = /^Among the years ([\d, ]+), which one is (NOT )?a leap year\?$/.exec(s))) {
    const years = m[1].split(', ').map(Number);
    assert.deepEqual(years.map(String).sort(), [...options].sort(), s);
    return String(only(years.filter((y) => leap(y) !== Boolean(m[2])), s));
  }
  if ((m = /^Which is the first leap year after (\d+)\?$/.exec(s))) return String(range(Number(m[1]) + 1, Number(m[1]) + 12).find(leap));
  if ((m = /^Which was the last leap year before (\d+)\?$/.exec(s))) return String(range(Number(m[1]) - 12, Number(m[1]) - 1).filter(leap).pop());
  if ((m = /^How many leap years are there from (\d+) to (\d+), counting both \1 and \2\?$/.exec(s))) return String(range(Number(m[1]), Number(m[2])).filter(leap).length);
  if ((m = new RegExp(`^How many odd days are there from ${DATE} to ${DATE}, counting both days\\?$`).exec(s))) {
    return String(walk(toT(m[1], m[2], m[3]), toT(m[4], m[5], m[6]) + MS) % 7);
  }
  if ((m = /^How many odd days are there in the whole years from (\d+) to (\d+), counting both years completely\?$/.exec(s))) {
    return String(walk(utc(Number(m[1]), 1, 1), utc(Number(m[2]) + 1, 1, 1)) % 7);
  }
  if ((m = /^\w+ was born on 29 February (\d+)\. After the day of birth, how many times does the date 29 February come up to the end of (\d+)\?$/.exec(s))) {
    assert.ok(leap(Number(m[1])), s);
    return String(range(Number(m[1]) + 1, Number(m[2])).filter(leap).length);
  }
  return assert.fail(`unparsed: ${s}`);
}

// ── same calendar ──
function solveSame(s, options) {
  let m;
  if ((m = /^Which of these years has exactly the same calendar as (\d+)\?$/.exec(s))) {
    const y = Number(m[1]);
    return String(only(options.map(Number).filter((o) => calendarOf(o) === calendarOf(y)), s));
  }
  const first = (y, step) => { let c = y + step; while (calendarOf(c) !== calendarOf(y)) c += step; return String(c); };
  if ((m = /^Which was the last year before (\d+) that had the same calendar as \1\?$/.exec(s)
    || /^Before (\d+), which year most recently had exactly the same calendar as \1\?$/.exec(s))) return first(Number(m[1]), -1);
  if ((m = /^Which is the first year after (\d+) that has the same calendar as \1\?$/.exec(s)
    || /^\w+ has kept a wall calendar of (\d+)\. In which year after \1 can it be used again for the first time\?$/.exec(s))) return first(Number(m[1]), 1);
  return assert.fail(`unparsed: ${s}`);
}

// ── inside a month or a year ──
function solveMonth(s) {
  let m;
  const across = (filter, f) => only(MONTHS_28.filter(filter).map(f), s);
  if ((m = new RegExp(`^The ${ORD} of a month is a ${D}\\. Which of these dates of the same month is also a \\2\\?$`).exec(s))) {
    return { match: (o) => { const d = parseInt(o, 10); return d !== Number(m[1]) && across((mo) => weekdayOf(mo.y, mo.m, Number(m[1])) === DAY.indexOf(m[2]) && d <= mo.len, (mo) => weekdayOf(mo.y, mo.m, d) === DAY.indexOf(m[2])); } };
  }
  if ((m = new RegExp(`^The 1st of a month is a ${D}\\. What is the date of the (\\w+) ${D} of that month\\?$`).exec(s))) {
    return ord(across((mo) => mo.first === DAY.indexOf(m[1]), (mo) => datesOn(mo, DAY.indexOf(m[3]))[NTH[m[2]] - 1]));
  }
  if ((m = new RegExp(`^(1 January|31 December) of (an ordinary \\(non-leap\\) year|a leap year) is a ${D}\\. What day (?:is|was) (1 January|31 December) of the same year\\?$`).exec(s))) {
    const [from, to] = [m[1], m[4]].map((x) => (x === '1 January' ? [1, 1] : [12, 31]));
    const years = range(2001, 2028).filter((y) => leap(y) === (m[2] === 'a leap year') && weekdayOf(y, ...from) === DAY.indexOf(m[3]));
    return only(years.map((y) => DAY[weekdayOf(y, ...to)]), s);
  }
  if ((m = new RegExp(`^A month has (\\d+) days and its 1st is a ${D}\\. How many ${D}s are there in that month\\?$`).exec(s))) {
    return String(across((mo) => mo.len === Number(m[1]) && mo.first === DAY.indexOf(m[2]), (mo) => datesOn(mo, DAY.indexOf(m[3])).length));
  }
  if ((m = new RegExp(`^The (\\w+) ${D} of a month is the ${ORD}\\. What is the date of the (\\w+) ${D} of the same month\\?$`).exec(s))) {
    return ord(across((mo) => datesOn(mo, DAY.indexOf(m[2]))[NTH[m[1]] - 1] === Number(m[3]), (mo) => datesOn(mo, DAY.indexOf(m[5]))[NTH[m[4]] - 1]));
  }
  if ((m = new RegExp(`^A month of (\\d+) days has (five .+)\\. What day of the week is the ${ORD} of that month\\?$`).exec(s))) {
    const fives = [...m[2].matchAll(new RegExp(`five ${D}s`, 'g'))].map((x) => DAY.indexOf(x[1]));
    return across((mo) => mo.len === Number(m[1]) && fives.every((w) => datesOn(mo, w).length === 5), (mo) => DAY[weekdayOf(mo.y, mo.m, Number(m[3]))]);
  }
  if ((m = new RegExp(`^What is the date of the last ${D} of ${M} (\\d+)\\?$`).exec(s))) {
    const y = Number(m[3]); const mon = MONTH.indexOf(m[2]) + 1;
    return ord(datesOn({ y, m: mon, len: lengthOf(y, mon) }, DAY.indexOf(m[1])).pop());
  }
  return assert.fail(`unparsed: ${s}`);
}

// ── remembered-date puzzles ──
const isPrime = (n) => n > 1 && range(2, n - 1).every((k) => n % k);
function parseClue(text) {
  let m;
  if ((m = new RegExp(`^after the ${ORD} but before the ${ORD} of ${M}$`).exec(text))) return { mon: m[3], ok: (d) => d > +m[1] && d < +m[2] };
  if ((m = new RegExp(`^on or after the ${ORD} and on or before the ${ORD} of ${M}$`).exec(text))) return { mon: m[3], ok: (d) => d >= +m[1] && d <= +m[2] };
  if ((m = new RegExp(`^(after|before) the ${ORD} of ${M}$`).exec(text))) return { mon: m[3], ok: (d) => (m[1] === 'after' ? d > +m[2] : d < +m[2]) };
  if ((m = new RegExp(`^an (even|odd)-numbered date of ${M}$`).exec(text))) return { mon: m[2], ok: (d) => d % 2 === (m[1] === 'even' ? 0 : 1) };
  if ((m = new RegExp(`^a date of ${M} that is (not )?a prime number$`).exec(text))) return { mon: m[1], ok: (d) => isPrime(d) !== Boolean(m[2]) };
  if ((m = new RegExp(`^a date of ${M} that is (not )?divisible by (\\d+)$`).exec(text))) return { mon: m[1], ok: (d) => (d % Number(m[3]) === 0) !== Boolean(m[2]) };
  if ((m = new RegExp(`^a ${D} in ${M}$`).exec(text))) return { mon: m[2], ok: (d, y) => weekdayOf(y, MONTH.indexOf(m[2]) + 1, d) === DAY.indexOf(m[1]) };
  return assert.fail(`unparsed clue: ${text}`);
}
function solvePuzzle(s) {
  const end = /(?:If both are correct|If all of this is correct), on which date is the birthday\?$/.exec(s);
  assert.ok(end, `unparsed: ${s}`);
  let body = s.slice(0, end.index).trim();
  let lead = null;
  const l = new RegExp(`^The 1st of ${M} that year was a ${D}\\. `).exec(body);
  if (l) { lead = l; body = body.slice(l[0].length); }
  const clues = body.split(/(?<=\.) /).map((line) => {
    const m = /^(?:\w+ remembers that the birthday of .+? is|.+? remembers that it is|It is also known that the birthday is) (.+)\.$/.exec(line);
    assert.ok(m, `unparsed sentence: ${line}`);
    return parseClue(m[1]);
  });
  assert.ok(clues.length >= 2);
  const month = MONTH.indexOf(only(clues.map((c) => c.mon), s)) + 1;
  const months = MONTHS_28.filter((mo) => mo.m === month && (!lead || (lead[1] === MONTH[month - 1] && mo.first === DAY.indexOf(lead[2]))));
  const answer = only(months.flatMap((mo) => range(1, mo.len).filter((d) => clues.every((c) => c.ok(d, mo.y)))), s);
  return `${answer} ${MONTH[month - 1]}`;
}

/** Index-free check: exactly one option of the question matches, and it is the keyed one. */
function check(pattern, stem, options, key) {
  const solvers = {
    days_later: solveDays, day_from_date: solveFromDate, date_to_day: solveDate,
    leap_odd_days: solveLeap, same_calendar: solveSame, month_weekdays: solveMonth, date_puzzle: solvePuzzle,
  };
  assert.ok(solvers[pattern], `no solver for ${pattern}`);
  const want = solvers[pattern](stem, options);
  const hits = options.filter((o) => (want.match ? want.match(o) : o === want));
  assert.equal(hits.length, 1, `${stem}\noptions ${options}\nsolver says ${want.match ? 'one matching date' : want}`);
  assert.equal(hits[0], key, `${stem}\nkeyed ${key}, solver ${hits[0]}`);
}

/** Fresh questions in the shape of the exported file, the key first. */
function fresh() {
  seed(987654);
  const raw = [];
  const gens = gen.topics[0].gens;
  for (let i = 0; raw.length < 400 && i < 2000; i++) { const q = gens[i % gens.length](); if (q) raw.push(q); }
  for (const [name, list] of Object.entries(gen.FRAMINGS)) {
    for (const f of list) {
      for (let i = 0; i < 5; i++) {
        let q = null;
        for (let t = 0; t < 300 && !q; t++) q = gen.GENERATORS[name](f);
        assert.ok(q, `${name}/${f} produces questions`);
        raw.push(q);
      }
    }
  }
  return raw.map((b) => {
    const opts = [...b.options].sort((x, y) => (y.oid === b.correct_option_id) - (x.oid === b.correct_option_id));
    return { d: b.difficulty, q: b.stem, o: opts.map((o) => o.text.en), obn: opts.map((o) => o.text.bn), steps: b.solution.steps, pattern: b.pattern, time: b.expected_time_sec, traps: b.solution.traps, short: b.solution.shortcut };
  });
}
const FRESH = fresh();
const ALL = [...set.questions, ...FRESH];

test('enough questions, every pattern, the planned difficulty mix', () => {
  assert.equal(set.questions.length, 180);
  assert.ok(FRESH.length >= 400);
  assert.deepEqual([1, 2, 3, 4, 5].map((d) => set.questions.filter((q) => q.d === d).length), [27, 45, 54, 36, 18]);
  assert.equal(new Set(set.questions.map((q) => q.q.en)).size, 180);
});

test('every keyed answer is re-derived from the question text and is the only right option', () => {
  for (const q of ALL) check(q.pattern, q.q.en, q.o, q.o[0]);
});

test('the solvers agree with hand-checked answers', () => {
  check('days_later', 'Today is Tuesday. What day of the week will it be 61 days from today?', ['Sunday', 'Monday', 'Saturday', 'Friday'], 'Sunday');
  check('day_from_date', '15 August 2020 is a Saturday. What day of the week is 15 August 2023?', ['Tuesday', 'Monday', 'Sunday', 'Friday'], 'Tuesday');
  check('date_to_day', 'What day of the week is 26 January 1950?', ['Thursday', 'Monday', 'Sunday', 'Friday'], 'Thursday');
  check('same_calendar', 'Which is the first year after 2023 that has the same calendar as 2023?', ['2034', '2029', '2030', '2051'], '2034');
  assert.throws(() => check('date_puzzle', 'Rina remembers that the birthday of a friend is after the 3rd but before the 7th of May. A neighbour remembers that it is after the 4th but before the 9th of May. If both are correct, on which date is the birthday?', ['5 May', '6 May', '4 May', '7 May'], '5 May'), /expected one answer/);
});

test('the 6 / 11 / 28 year rule taught with the questions holds from 1901 to 2099', () => {
  for (let y = 1901; y <= 2099; y++) {
    const gap = leap(y) ? 28 : y % 4 === 1 ? 6 : 11;
    if (y + gap > 2099) continue;
    let c = y + 1;
    while (calendarOf(c) !== calendarOf(y)) c++;
    assert.equal(c - y, gap, `${y}`);
  }
});

const digits = (s) => (s.match(/\d+/g) || []).sort().join();

test('four different options, both languages, the same numbers, steps and time', () => {
  for (const q of ALL) {
    const bn = q.obn ?? q.o;
    assert.equal(new Set(q.o).size, 4, q.q.en);
    assert.equal(new Set(bn).size, 4, q.q.en);
    assert.ok(BN.test(q.q.bn) && !BN.test(q.q.en), q.q.en);
    assert.equal(digits(q.q.en), digits(q.q.bn), `${q.q.en}\n${q.q.bn}`);
    q.o.forEach((o, i) => {
      assert.equal(digits(o), digits(bn[i]), q.q.en);
      assert.ok(!BN.test(o) && (BN.test(bn[i]) || /^\d+$/.test(bn[i])), `${o} / ${bn[i]}`);
    });
    assert.ok(q.steps.length >= 2 && q.steps.length <= 5, q.q.en);
    for (const st of q.steps) assert.ok(!BN.test(st.en) && BN.test(st.bn), st.bn);
    assert.ok(!/undefined|NaN|null|\$|\*/.test(JSON.stringify([q.q, q.o, bn, q.steps])), q.q.en);
    assert.ok(!/করুন|আপনি|নিন|দিন করে/.test(q.q.bn), q.q.bn);
    assert.ok(q.time >= 30 && q.time <= 90, q.q.en);
  }
  for (const q of FRESH) {
    for (const t of q.traps) assert.ok(!BN.test(t.note.en) && BN.test(t.note.bn));
    assert.ok(!BN.test(q.short.en) && BN.test(q.short.bn));
  }
});

test('pattern keys match the pattern guide, and the key is not always in the same place', () => {
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  for (const q of ALL) assert.ok(keys.has(q.pattern), q.pattern);
  for (const k of keys) assert.ok(set.questions.some((q) => q.pattern === k), `pattern ${k} has questions`);
  seed(5);
  const places = new Set();
  for (let i = 0; i < 80; i++) {
    const q = gen.topics[0].gens[i % 20]();
    places.add(q.options.findIndex((o) => o.oid === q.correct_option_id));
  }
  assert.equal(places.size, 4);
});

test('the worked examples and try-it questions of the pattern guide have the right answers', () => {
  for (const p of patternsDoc.patterns) {
    check(p.key, p.example.question.en, p.tryIt.options.length && exampleOptions(p), p.example.answer.en);
    check(p.key, p.tryIt.question.en, p.tryIt.options.map((o) => o.en), p.tryIt.options[p.tryIt.correct].en);
  }
});
/** The answer of the worked example among three clearly different values of the same kind. */
function exampleOptions(p) {
  const a = p.example.answer.en;
  if (p.key === 'leap_odd_days' && /^Among/.test(p.example.question.en)) return /years ([\d, ]+),/.exec(p.example.question.en)[1].split(', ');
  let others;
  if (DAY.includes(a)) others = DAY.filter((d) => d !== a).slice(0, 3);
  else if (/^\d{4}$/.test(a)) others = [1, 2, 3].map((k) => String(Number(a) + k));
  else if (/^\d+$/.test(a)) others = [1, 2, 3].map((k) => String(Number(a) + k));
  else if (/^\d+ \w+$/.test(a)) others = [1, 2, 3].map((k) => a.replace(/^\d+/, (n) => String(Number(n) + k)));
  else others = [1, 2, 3].map((k) => ord(parseInt(a, 10) + k));
  return [a, ...others];
}
