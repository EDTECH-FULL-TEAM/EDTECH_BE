'use strict';

/**
 * How a game asks a question (improvement plan, Batch 6). Pure. The Book's own questions are asked in a harder way:
 * - detective: "tap the wrong part" becomes "tap it and type it correctly" (type repair)
 * - builder:   a Bengali sentence to translate becomes word tiles with a few unneeded words (type order)
 * The question keeps its id and concept, so memory and the mistake notebook treat it as the same question.
 */

const content = require('./content');
const { normalize, matches } = require('./normalize');
const { third } = require('./ai/rules');
const { GAMES, OWN_ITEMS } = require('../../../db/english/games');

const GAME_IDS = GAMES.map((g) => g.id);
const isGame = (id) => GAME_IDS.includes(id);
const wordsOf = (s) => String(s).trim().split(/\s+/);

/** A question by id with the lesson it belongs to ({ item, part, chapter }); the games' own have no lesson. */
function findItem(id) {
  const own = OWN_ITEMS.get(id);
  return own ? { item: own, part: null, chapter: null } : content.itemWithContext(id);
}

/** Sentence questions only: not letters and sounds, not headings, tables or "delete this" repairs. */
function canRepair(item) {
  if (item.type !== 'error' || item.options || item.strictPunctuation) return false;
  if (/^(alphabet|sound|vowel|spell|punct|precis|report|letter|essay|para|exam)/.test(item.concept)) return false;
  const parts = item.segments;
  if (parts.length < 2 || wordsOf(parts.join(' ')).length < 4 || parts.some((s) => /[→—_|:]/.test(s))) return false;
  if (/[()→—/]/.test(item.fix) || wordsOf(item.fix).length > 6) return false;
  return normalize(item.fix) !== normalize(parts[item.wrong]); // a capital letter or a comma cannot be checked here
}

const PAIRS = {
  is: 'are', are: 'is', am: 'is', was: 'were', were: 'was', has: 'have', have: 'has', does: 'do', do: 'does', a: 'an', an: 'a',
  he: 'him', him: 'he', i: 'me', me: 'my', they: 'them', them: 'they', we: 'us', us: 'we', since: 'for',
  went: 'gone', gone: 'went', ate: 'eaten', eaten: 'ate', saw: 'seen', seen: 'saw', wrote: 'written', written: 'wrote',
  came: 'comes', took: 'taken', taken: 'took', gave: 'given', given: 'gave', broke: 'broken', broken: 'broke',
};
/** Base verbs common enough to offer with or without -s. */
const VERBS = ['go', 'eat', 'read', 'write', 'play', 'work', 'live', 'know', 'want', 'need', 'drink', 'speak', 'teach', 'come', 'take', 'give', 'make', 'help', 'love', 'sing', 'run', 'sell', 'buy'];
for (const v of VERBS) { PAIRS[v] ??= third(v); PAIRS[third(v)] ??= v; }
/** Either form can be right with these, so such a word pair would be unfair. */
const EITHER = /\b(if|wish|as though|police|family|team|staff|government|committee|public|crowd|class|none|neither|either|number|nor|or|who|which|that|data)\b/i;

/** Wrong forms of the sentence's own words: at most one per word, none that would also make a right sentence. */
function extraWords(item, max) {
  const sentence = item.accept[0];
  if (EITHER.test(sentence)) return [];
  const tokens = wordsOf(sentence.replace(/[.!?]+$/, ''));
  const own = new Set(tokens.map((w) => w.toLowerCase()));
  const out = [];
  tokens.forEach((w, i) => {
    const other = PAIRS[w.toLowerCase()];
    if (!other || own.has(other) || out.includes(other)) return;
    if (matches(tokens.map((x, k) => (k === i ? other : x)).join(' '), item.accept)) return;
    out.push(other);
  });
  return out.slice(0, max);
}

const LOWER = new Set('the a an my your his her its our their he she it we you they this that these those there do does did is are was were am has have had will would can could may might must should shall what when where why how who which whose let please if though although when while because no not every all some many most one two three in on at by for from to of with after before'.split(' '));

function canBuild(item) {
  if (item.type !== 'translate' || item.strictPunctuation) return false;
  const s = item.accept[0];
  const n = wordsOf(s).length;
  return n >= 5 && n <= 11 && !/[,;:"“”()\d/-]/.test(s) && !/[.!?]./.test(s) && extraWords(item, 1).length > 0;
}

function asBuilder(item) {
  const s = item.accept[0].replace(/[.!?]+$/, '');
  const answer = wordsOf(s).map((w, i) => (i === 0 && LOWER.has(w.toLowerCase()) ? w.toLowerCase() : w));
  return { ...item, type: 'order', answer, extra: extraWords(item, item.difficulty) };
}

/** The question as this game asks it (other quizzes: unchanged). */
function playItem(game, item) {
  if (game === 'detective' && item.type === 'error') return { ...item, type: 'repair' };
  if (game === 'builder' && item.type === 'translate') return asBuilder(item);
  return item;
}

const fits = { detective: (it) => canRepair(it) || (it.type === 'correct' && wordsOf(it.prompt?.en || '').length <= 10), builder: canBuild, translate: (it) => it.type === 'translate' };

/** On two questions of a round, "which rule was broken?": the right rule and two of other chapters, not counted. */
function ruleChoices(items, item) {
  const i = items.indexOf(item);
  const mine = content.conceptCard(item.concept);
  if (i % 4 !== 2 || !mine) return null;
  const others = [];
  for (const it of items) {
    const c = content.conceptCard(it.concept);
    if (c && c.chapter !== mine.chapter && !others.some((o) => o.chapter === c.chapter)) others.push(c);
  }
  if (others.length < 2) return null;
  const options = others.slice(0, 2);
  options.splice(i % 3, 0, mine);
  return { answer: mine.id, options: options.map((c) => ({ id: c.id, title: c.title })) };
}

module.exports = { GAMES, GAME_IDS, isGame, findItem, playItem, canRepair, canBuild, extraWords, ruleChoices, fits };
