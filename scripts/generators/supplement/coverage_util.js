'use strict';

/**
 * Helpers shared by the coverage generators (coverage_<chapter>.js): question types for
 * the learning patterns that had no questions in the bank (admin → Math Coverage).
 *
 * Every maker returns a question built with common.build() and carries, as a hidden
 * (non-enumerable) `given` property, the numbers shown to the student and the variant.
 * test/quantCoverage.test.js feeds `given` to an independent solver and requires the
 * same answer text; the property never reaches the database because the seeder copies
 * only enumerable fields.
 */

const { T, n2, r2, gcd, shuffle } = require('../common');

/** Number + unit; a plural English word becomes singular for 1 ("1 year", "1 minute"). */
const unit = (en, bn) => (v) => T(`${n2(v)} ${r2(v) === 1 && /^[a-z]+s$/.test(en) ? en.slice(0, -1) : en}`, `${n2(v)} ${bn}`);
const plain = (v) => T(n2(v), n2(v));
const rupee = (v) => T(`₹${n2(v)}`, `₹${n2(v)}`);
const hint = (v, en, bn) => [v, en, bn];

/** True when x shows exactly with at most two decimals. */
const clean = (x) => Number.isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-7;
const isInt = (x) => Number.isFinite(x) && Math.abs(x - Math.round(x)) < 1e-9;

/** A round step near 10% of the answer: 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, ... */
function niceStep(answer, minimum) {
  const target = Math.max(minimum, Math.abs(answer) * 0.1);
  const steps = [0.5];
  for (let p = 1; p <= 1e7; p *= 10) steps.push(p, 2 * p, 2.5 * p, 5 * p);
  return steps.filter((x) => x >= minimum && x <= target).pop() ?? minimum;
}

/**
 * Four numeric options: the answer, the trap values in `hints` ([value, trapEn, trapBn])
 * that look like possible answers, then values a round step away. A distractor is a
 * whole number when the answer is one, otherwise exact to two decimals, so "70223"
 * beside "70224" or "7.51" beside "7.5" never gives the answer away.
 */
function choices(ans, fmt, hints = [], { neg = false } = {}) {
  const wholeOnly = isInt(ans);
  const used = new Set([fmt(r2(ans)).en]);
  const wrong = [];
  const add = (value, trap) => {
    if (wrong.length === 3 || !Number.isFinite(value)) return;
    if (neg ? Math.abs(value) < 1e-9 : value <= 0) return;
    if (wholeOnly ? !isInt(value) : !clean(value)) return;
    const text = fmt(r2(value));
    if (used.has(text.en)) return;
    used.add(text.en);
    wrong.push({ ...text, ...(trap && { trap }) });
  };
  for (const [value, en, bn] of hints) add(value, en ? T(en, bn) : undefined);
  const step = niceStep(ans, wholeOnly ? 1 : 0.5);
  for (const k of shuffle([1, -1, 2, -2, 3, 4])) add(ans + k * step);
  for (let k = 5; wrong.length < 3 && k < 80; k++) add(ans + k * step);
  return { correct: fmt(r2(ans)), wrong };
}

/** Minutes -> "2 hours 30 minutes" / "2 ঘণ্টা 30 মিনিট". */
function hm(m) {
  const h = Math.floor(m / 60);
  const mm = Math.round(m - h * 60);
  const en = [h && `${h} hour${h === 1 ? '' : 's'}`, mm && `${mm} minute${mm === 1 ? '' : 's'}`].filter(Boolean).join(' ');
  const bn = [h && `${h} ঘণ্টা`, mm && `${mm} মিনিট`].filter(Boolean).join(' ');
  return T(en || '0 minutes', bn || '0 মিনিট');
}

/** p/q in lowest terms: "3/4", or "2" when it is whole; negative sign in front. */
function frac(p, q) {
  if (q < 0) [p, q] = [-p, -q];
  const g = gcd(Math.abs(p), q) || 1;
  const [a, b] = [p / g, q / g];
  const sign = a < 0 ? '−' : '';
  return b === 1 ? `${sign}${Math.abs(a)}` : `${sign}${Math.abs(a)}/${b}`;
}

const ratioText = (a, b) => {
  const g = gcd(a, b);
  return `${a / g} : ${b / g}`;
};

/**
 * Four options for an answer given as text. `wrongTexts` are [text, trapEn?, trapBn?]
 * candidates, in order of preference; the first three distinct ones are used.
 * Returns null when three distinct wrong options cannot be found.
 */
function textChoices(answer, wrongTexts) {
  const used = new Set([answer]);
  const wrong = [];
  for (const [text, en, bn] of wrongTexts) {
    if (wrong.length === 3) break;
    if (!text || used.has(text)) continue;
    used.add(text);
    wrong.push({ ...T(text, text), ...(en && { trap: T(en, bn) }) });
  }
  if (wrong.length < 3) return null;
  return { correct: T(answer, answer), wrong };
}

/** Ratio options a : b with trap ratios first, then near ratios (swapped, ±1 on a term). */
function ratioChoices([a0, b0], traps = []) {
  const g = gcd(a0, b0);
  const [a, b] = [a0 / g, b0 / g];
  const near = shuffle([[b, a], [a + 1, b], [a, b + 1], [a + 2, b + 1], [a + 1, b + 2], [a, b + 2]])
    .filter(([x, y]) => x > 0 && y > 0)
    .map(([x, y]) => [ratioText(x, y)]);
  return textChoices(ratioText(a, b), [
    ...traps.filter(([[x, y]]) => x > 0 && y > 0 && isInt(x) && isInt(y)).map(([[x, y], en, bn]) => [ratioText(x, y), en, bn]),
    ...near,
  ]);
}

/** Fraction options p/q with trap fractions first, then nearby fractions. */
function fracChoices([p, q], traps = []) {
  const near = shuffle([[q, p], [p + 1, q], [p, q + 1], [p - 1, q], [p + 2, q + 1], [p + 1, q + 2]])
    .filter(([x, y]) => y > 0 && x !== 0)
    .map(([x, y]) => [frac(x, y)]);
  return textChoices(frac(p, q), [...traps.filter(([[, y]]) => y).map(([[x, y], en, bn]) => [frac(x, y), en, bn]), ...near]);
}

/** Attach the hidden check data (see the header). */
function withGiven(question, given) {
  if (question) Object.defineProperty(question, 'given', { value: given, enumerable: false });
  return question;
}

/**
 * A maker that retries until it builds a question (or gives up). The seeder calls each
 * generator of a chapter in turn, so a maker whose numbers are often rejected would
 * otherwise get far fewer questions than the others.
 */
const retry = (maker, tries = 2000) => () => {
  for (let i = 0; i < tries; i++) {
    const question = maker();
    if (question) return question;
  }
  return null;
};

/** The correct option's English text. */
const answerOf = (q) => q.options.find((o) => o.oid === q.correct_option_id).text.en;

module.exports = { retry, choices, niceStep, unit, plain, rupee, hint, clean, isInt, hm, frac, ratioText, textChoices, ratioChoices, fracChoices, withGiven, answerOf, r2 };
