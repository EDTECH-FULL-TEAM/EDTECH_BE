'use strict';

/**
 * More practice questions for every lesson, made from sentences the lesson already teaches (plan X-05). Pure.
 * - examples[n]   → word tiles to put in order          <part>-x01 …
 * - translate[n]  → a Bengali sentence to translate      <part>-t01 …  (when no written question asks it already)
 * - rightWrong[n] → "which sentence is right?"           <part>-r01 …  (its options: the lesson's own wrong sentences)
 * Ids come from the row's position, so rows are edited in place or appended, never inserted (as with items).
 * Rows that would make an unfair question are left out: by shape here, by hand in db/english/derived.js.
 */

const { normalize } = require('./normalize');
const { LEAVE_OUT, ALSO_RIGHT, NOT_WRONG } = require('../../../db/english/derived');

const ORDER_WORDS = { min: 3, max: 9 };
const TRANSLATE_WORDS = { min: 3, max: 12 };
const TITLES = /\b(Mr|Mrs|Ms|Dr|St|No)\./g;

const wordsOf = (s) => s.trim().split(/\s+/);
const two = (n) => String(n + 1).padStart(2, '0');
const plain = (s) => typeof s === 'string' && s.trim() !== '' && !/[*_`()[\]/\\=→|<>+—]|\.\.\.|…/.test(s);
/** One whole English sentence: no notes, no second sentence, no Bengali. */
const sentence = (s) => plain(s) && /^["']?[A-Z]/.test(s) && /[.?!]["']?$/.test(s) && !/[.?!]["']?\s+\S/.test(s.replace(TITLES, '$1')) && !/[\u0980-\u09ff]/.test(s);
const within = (s, { min, max }) => wordsOf(s).length >= min && wordsOf(s).length <= max;

const LOWER = new Set('the a an my your his her its our their he she it we you they this that these those there do does did is are was were am has have had will would can could may might must should shall what when where why how who which whose let please if though although when while because no not every all some many most one two three in on at by for from to of with after before'.split(' '));
/** A sentence as word tiles: no full stop, and no capital on a small first word, so neither gives the order away. */
const tilesOf = (s) => wordsOf(s.replace(/[.!?]+$/, '')).map((w, i) => (i === 0 && LOWER.has(w.toLowerCase()) ? w.toLowerCase() : w));

/** The concept most of the lesson's own questions test; null when the lesson mixes several skills. */
function conceptOf(part, skillOf) {
  if (new Set(part.concepts.map(skillOf)).size !== 1) return null;
  const n = new Map();
  for (const it of part.items) n.set(it.concept, (n.get(it.concept) || 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] || part.concepts[0];
}

function deriveItems(part, { skillOf = (c) => c } = {}) {
  const concept = conceptOf(part, skillOf);
  if (!concept) return [];
  const out = [];
  const asked = new Set();
  for (const it of part.items) {
    if (it.type === 'order') asked.add(normalize(it.answer.join(' ')));
    if (['translate', 'build', 'order'].includes(it.type)) for (const a of it.accept || []) if (typeof a === 'string') asked.add(normalize(a));
  }
  const add = (id, make) => { if (!LEAVE_OUT.has(id)) out.push({ id, concept, ...make() }); };

  (part.examples || []).forEach((row, i) => {
    if (!plain(row.bn) || !sentence(row.en) || /["“”]/.test(row.en) || !within(row.en, ORDER_WORDS) || asked.has(normalize(row.en))) return;
    const id = `${part.id}-x${two(i)}`;
    asked.add(normalize(row.en));
    add(id, () => ({
      type: 'order',
      difficulty: wordsOf(row.en).length <= 5 ? 1 : 2,
      prompt: { bn: `শব্দ সাজিয়ে ইংরেজিতে লেখো: ${row.bn}` },
      answer: tilesOf(row.en),
      accept: [row.en, ...(ALSO_RIGHT[id] || [])],
      explain: { bn: row.note || '' },
    }));
  });

  (part.translate || []).forEach((row, i) => {
    if (!plain(row.bn) || !sentence(row.en) || !within(row.en, TRANSLATE_WORDS) || asked.has(normalize(row.en))) return;
    const id = `${part.id}-t${two(i)}`;
    asked.add(normalize(row.en));
    add(id, () => ({
      type: 'translate',
      difficulty: wordsOf(row.en).length <= 8 ? 2 : 3,
      prompt: { bn: row.bn },
      accept: [row.en, ...(ALSO_RIGHT[id] || [])],
      explain: { bn: row.note || '' },
    }));
  });

  const usable = (part.rightWrong || []).map((row, i) => ({ row, id: `${part.id}-r${two(i)}` }))
    .filter(({ row, id }) => sentence(row.right) && plain(row.wrong) && row.wrong.trim() !== row.right.trim() && !NOT_WRONG.has(id));
  if (usable.length >= 2) {
    usable.forEach(({ row, id }, i) => {
      const others = [usable[(i + 1) % usable.length]].filter((u) => u.row.wrong !== row.wrong && u.row.wrong !== row.right);
      const choices = [{ text: row.right, why: null }, ...[{ row }, ...others].map((u) => ({ text: u.row.wrong, why: `ঠিক বাক্য: **${u.row.right}** ${u.row.why || ''}`.trim() }))];
      add(id, () => ({
        type: 'mcq',
        difficulty: 2,
        prompt: { bn: 'কোন বাক্যটি ঠিক?' },
        options: choices.map((c) => c.text),
        answer: 0,
        whyWrong: choices.map((c) => c.why),
        explain: { bn: row.why || '' },
      }));
    });
  }
  return out;
}

module.exports = { deriveItems, tilesOf };
