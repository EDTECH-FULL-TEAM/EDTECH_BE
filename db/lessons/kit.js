'use strict';

/**
 * Small helpers for lessons whose tables are the same in both languages except for the explanation
 * column (the MS Office lessons). A cell is one string for both languages, or [en, bn].
 */

const T = (en, bn) => ({ en, bn });
const E = (question, steps, answer) => ({ question, steps, answer });
const inBoth = (part) => (typeof part === 'string' ? { en: part, bn: part } : part);

/** A section: English heading, Bengali heading, then paragraphs and tables in order. */
const sec = (en, bn, ...parts) => {
  const all = parts.map(inBoth);
  return { heading: T(en, bn), body: T(all.map((p) => p.en).join('\n\n'), all.map((p) => p.bn).join('\n\n')) };
};

const table = (head, rows) => {
  const line = (cells, i) => `| ${cells.map((c) => (Array.isArray(c) ? c[i] : c)).join(' | ')} |`;
  const draw = (i) => [line(head, i), `|${'---|'.repeat(head.length)}`, ...rows.map((r) => line(r, i))].join('\n');
  return T(draw(0), draw(1));
};
/** Keys and what they do: rows of [keys, English, Bengali]. */
const keys = (rows) => table([['Keys', 'Key'], ['What it does', 'কাজ']], rows.map(([k, en, bn]) => [`**${k}**`, [en, bn]]));

/** A formula as typed in a cell. The dollar sign is written so that it is never read as the start of a maths formula. */
const F = (formula) => (formula.includes('$') ? `**${formula.replace(/\*/g, '\\*').replace(/\$/g, '&#36;')}**` : `\`${formula}\``);

const rule = (en, bn, enWhy, bnWhy) => ({ label: T(en, bn), explain: T(enWhy, bnWhy) });

module.exports = { T, E, F, keys, rule, sec, table };
