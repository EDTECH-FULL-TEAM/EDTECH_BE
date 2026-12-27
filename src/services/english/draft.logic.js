'use strict';

/**
 * First and second version of the same report or précis (improvement plan §5, "Improvement"): what the student put
 * right, what is still there and what is new. Pure; it compares only what the checker can find.
 */

const key = (e) => `${String(e.wrong || '').toLowerCase()}→${String(e.right || '').toLowerCase()}`;
const brief = (e) => ({ wrong: e.wrong, right: e.right, rule_bn: e.rule_bn || null });
const rate = (errors, words) => (words ? Math.round((errors / words) * 1000) / 10 : 0);

/** before, after: { words, checks: [{ id, ok }], points: [boolean], errors } */
function compareDrafts(before, after) {
  const left = after.errors.map(key);
  const gone = [];
  const again = [];
  for (const e of before.errors) {
    const i = left.indexOf(key(e));
    if (i < 0) gone.push(brief(e));
    else {
      left.splice(i, 1);
      again.push(brief(e));
    }
  }
  const fresh = [];
  for (const k of left) {
    const e = after.errors.find((x) => key(x) === k && !fresh.includes(x));
    if (e) fresh.push(e);
  }
  const side = (d) => ({ words: d.words, points: d.points.filter(Boolean).length, of: d.points.length, mistakes: d.errors.length, per100: rate(d.errors.length, d.words) });
  const okBefore = new Map(before.checks.map((c) => [c.id, c.ok]));
  return {
    before: side(before),
    after: side(after),
    gone,
    again,
    fresh: fresh.map(brief),
    pointsAdded: after.points.map((ok, i) => (ok && before.points[i] === false ? i : -1)).filter((i) => i >= 0),
    partsFixed: after.checks.filter((c) => c.ok && okBefore.get(c.id) === false).map((c) => c.id),
  };
}

module.exports = { compareDrafts };
