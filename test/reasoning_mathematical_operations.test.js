'use strict';

/**
 * Reasoning: Mathematical Operations. Every question is solved again from its English text, with JavaScript's
 * own arithmetic instead of the generator's fractions: signs are swapped as the text says and every option is tried.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_mathematical_operations');
const patternsDoc = require('../db/patterns/reasoning/mathematical_operations');
const set = require('../db/question_sets/reasoning/mathematical_operations.json');

const JS = { '+': '+', '−': '-', '×': '*', '÷': '/', '²': '**2' };
/** The value of printed arithmetic such as "5 × 6 + 2² ÷ 4". */
function value(text) {
  const js = text.replace(/[+−×÷²]/g, (c) => JS[c]);
  assert.match(js, /^[\d\s+\-*/().]+$/, `not arithmetic: ${text}`);
  return new Function(`return (${js});`)();
}
const same = (a, b) => Math.abs(a - b) < 1e-9;
const holds = (eq) => { const [l, r] = eq.split('='); return same(value(l), value(r)); };
/** Swap signs all at once by a table. */
const swap = (text, table) => text.replace(/./gu, (c) => table[c] ?? c);

/** A function (x, y) for "2a + 3b", "(a − b)²", "a × b + a", ... */
function rule(body) {
  const spaced = body.replace(/(\d)([ab(])/g, '$1 × $2').replace(/([ab)])([ab(])/g, '$1 × $2');
  return (x, y) => value(spaced.replace(/a/g, `(${x})`).replace(/b/g, `(${y})`).replace(/\((\d+(?:\.\d+)?)\)/g, '($1)').replace(/\((-[\d.]+)\)/g, '(0 − $1)').replace(/− -/g, '− '));
}
/** "(7 ◆ 9) # 5" with the defined operations. */
function defined(expr, rules) {
  let s = expr.trim();
  const sign = `[${Object.keys(rules).join('')}]`;
  const one = new RegExp(`(-?\\d+) (${sign}) (-?\\d+)`);
  for (let i = 0; i < 9 && !/^-?\d+$/.test(s); i++) {
    const inner = new RegExp(`\\((-?\\d+) (${sign}) (-?\\d+)\\)`);
    const m = inner.exec(s) ?? one.exec(s);
    assert.ok(m, `cannot read ${s}`);
    s = s.replace(m[0], String(rules[m[2]](Number(m[1]), Number(m[3]))));
  }
  return Number(s);
}

/** The options that are right, by the text alone. */
function right(q) {
  const s = q.stem;
  const means = Object.fromEntries([...s.matchAll(/'([^'])' means '([^'])'/gu)].map((m) => [m[1], m[2]]));
  let m;
  if (Object.keys(means).length) {
    const expr = (/value of:? (.+?)(?: = \?|\?|\.)?$/.exec(s))[1];
    const v = value(swap(expr, means));
    return q.options.filter((o) => same(Number(o.replace('−', '-')), v));
  }
  if (/interchanged, which of the following equations/.test(s)) {
    const table = Object.fromEntries([...s.matchAll(/'(.)' and '(.)' are interchanged/g)].flatMap(([, a, b]) => [[a, b], [b, a]]));
    return q.options.filter((o) => holds(swap(o, table)));
  }
  if (/interchanged/.test(s)) {
    const eq = s.split('\n').at(-1);
    return q.options.filter((o) => {
      const [a, b] = o.split(' and ');
      if (/two signs/.test(s)) return holds(swap(eq, { [a]: b, [b]: a }));
      const [l, r] = eq.split('=');
      return same(value(l.replace(/\d+/g, (n) => (n === a ? b : n === b ? a : n))), value(r));
    });
  }
  if (/\*/.test(s)) {
    const eq = s.split('\n').at(-1);
    return q.options.filter((o) => { const signs = o.split(', '); let i = 0; return holds(eq.replace(/\*/g, () => signs[i++])); });
  }
  const rules = Object.fromEntries([...s.matchAll(/a (\S) b = (.+?)(?= and a |, )/gu)].map((x) => [x[1], rule(x[2])]));
  assert.ok(Object.keys(rules).length, `cannot read: ${s}`);
  const v = defined((/value of (.+?)[?.]$/.exec(s))[1], rules);
  return q.options.filter((o) => same(Number(o.replace('−', '-')), v));
}

const digits = (s) => (s.match(/\d+/g) ?? []).sort().join();
function check(q) {
  assert.equal(new Set(q.options).size, 4, q.stem);
  assert.deepEqual(right(q), [q.key], q.stem);
  assert.match(q.bn, /[ঀ-৿]/);
  assert.equal(digits(q.bn), digits(q.stem), q.stem);
}

test('the question set: every key is the only right option', () => {
  assert.equal(set.questions.length, 180);
  for (const q of set.questions) check({ stem: q.q.en, bn: q.q.bn, options: q.o, key: q.o[0] });
});

test('fresh questions of every pattern, and the pattern sheet names the same patterns', () => {
  seed(7);
  const seen = new Set();
  const gens = gen.topics.flatMap((t) => t.gens);
  for (let i = 0, n = 0; n < 400 && i < 4000; i++) {
    const b = gens[i % gens.length]();
    if (!b || b.options.length !== 4) continue;
    n += 1;
    seen.add(b.pattern);
    check({ stem: b.stem.en, bn: b.stem.bn, options: b.options.map((o) => o.text.en), key: b.options.find((o) => o.oid === b.correct_option_id).text.en });
  }
  assert.deepEqual([...seen].sort(), patternsDoc.patterns.map((p) => p.key).sort());
});
