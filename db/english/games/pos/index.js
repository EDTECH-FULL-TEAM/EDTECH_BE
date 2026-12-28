'use strict';

/**
 * Parts of Speech Detective: every question, made from the labelled sentences and word sets. Modes:
 *   name   the marked word: which part of speech?                   G-P-012-n3
 *   find   tap the one word asked for (its part, or its partner)    G-P-012-a-adv, -m3 (word 3 describes which?), -r1 (what describes word 1?)
 *   all    tap every word of one part                               G-P-012-a-adj
 *   break  label the whole sentence                                 G-P-012-b
 *   same   one word in 2 or 3 sentences                             G-W-02
 *   trap   two look-alike jobs side by side                         G-X-05
 * Real exam questions (G-Y-01) are asked under `name`.
 */

const { LABELS, PARTS, WHY, DEFAULT_KIND, CONFUSED, pairKey } = require('./labels');
const SENTENCES = require('./sentences');
const { SAME, TRAPS, PYQ } = require('./sets');

const MODES = Object.freeze(['name', 'find', 'all', 'break', 'same', 'trap']);
const LEVELS = Object.freeze([1, 2, 3, 4]);
const pad = (n, size) => String(n).padStart(size, '0');
const bare = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
const inOrder = (list) => Object.keys(LABELS).filter((l) => list.includes(l));

/** 'adj:after>sister+det' → { part, kind, target, also } */
function parseTag(tag) {
  const m = /^([a-z]+)(?::([a-z]+))?(?:>([^+]+))?((?:\+[a-z]+)*)$/.exec(tag);
  if (!m) throw new Error(`bad label "${tag}"`);
  return { part: m[1], kind: m[2] || DEFAULT_KIND[m[1]], target: m[3] || null, plus: m[4].split('+').filter(Boolean) };
}
const whyOf = (word, t) => {
  const f = WHY[t.part]?.[t.kind];
  if (!f) throw new Error(`no explanation for ${t.part}:${t.kind} (${word})`);
  return f(word, t.target);
};
/** Another answer school books also give: a determiner is often called an adjective, and a number word a determiner. */
const alsoOf = (t) => [...t.plus, ...(t.part === 'det' ? ['adj'] : []), ...(t.part === 'adj' && t.kind === 'number' ? ['det'] : [])];

function parseSentence(text) {
  const raw = text.split(' ').map((token) => {
    const cut = token.indexOf('/');
    const shown = token.slice(0, cut).replaceAll('_', ' ');
    return { shown, word: bare(shown), ...parseTag(token.slice(cut + 1)) };
  });
  return raw.map((t) => {
    const at = t.target ? raw.findIndex((r) => r.word === t.target) : -1;
    if (t.target && at < 0) throw new Error(`"${t.target}" is not in: ${text}`);
    return { ...t, at, label: t.part === 'x' ? 'part' : t.part, also: alsoOf(t), why: whyOf(t.word, t) };
  });
}

/** The labels a student is most likely to weigh against the right one (level 1 shows only these four). */
const NEAR = { n: ['pr', 'v', 'adj'], pr: ['n', 'v', 'conj'], v: ['n', 'adj', 'adv'], adj: ['n', 'v', 'adv'], adv: ['adj', 'v', 'prep'], prep: ['adv', 'conj', 'v'], conj: ['prep', 'adv', 'pr'], intj: ['adv', 'n', 'v'], det: ['pr', 'n', 'prep'] };
const nearChoices = (labels) => {
  const out = [...labels];
  for (const l of labels.flatMap((x) => NEAR[x] || [])) if (out.length < 4 && !out.includes(l)) out.push(l);
  return inOrder(out);
};
const en = (label) => LABELS[label].title.en.toLowerCase();
const difficulty = (level) => Math.min(level, 3);

const items = [];
const add = (it) => items.push(Object.freeze({ ...it, difficulty: difficulty(it.level) }));

SENTENCES.forEach((s, i) => {
  const words = parseSentence(s.text);
  const shown = words.map((x) => x.shown);
  const base = { level: s.level, group: `P-${pad(i + 1, 3)}`, words: shown, bn: s.bn, tokens: words };
  const id = (rest) => `G-P-${pad(i + 1, 3)}-${rest}`;
  const text = shown.join(' ');
  const hard = (t) => t.part === 'x' || t.kind === 'inf'; // shown already labelled: one of nine labels would be unfair
  const helped = words.some((t) => ['aux', 'modal'].includes(t.kind));

  words.forEach((t, k) => {
    if (hard(t) || t.word.includes(' ') || t.kind === 'art' || (s.level === 1 && t.part === 'det')) return;
    add({
      ...base, id: id(`n${k + 1}`), type: 'pos_name', mode: 'name', concept: t.kind === 'gerund' ? 'nonfinite.gerund' : t.kind === 'participle' ? 'nonfinite.participle' : t.part === 'det' ? 'adj.determiners' : 'pos.identify',
      at: k, answer: t.label, also: t.also, parts: [t.label], choices: s.level === 1 ? nearChoices([t.label]) : [...PARTS],
      prompt: { en: text, bn: `**${t.word}** এই বাক্যে কোন পদ?` }, explain: { bn: t.why },
    });
  });

  // Every word of one part. Words with a second accepted part may be tapped or left.
  for (const part of PARTS) {
    if (part === 'det' && s.level === 1) continue;
    if (part === 'v' && words.some((t) => hard(t) || t.kind === 'gerund')) continue;
    const answers = [];
    const optional = [];
    words.forEach((t, k) => {
      const other = t.plus.length > 0 || t.part === 'x';
      if (t.label === part && !other) answers.push(k);
      else if (t.label === part || t.also.includes(part) || (t.part === 'x' && part === 'adj')) optional.push(k);
    });
    if (!answers.length) continue;
    const many = answers.length > 1;
    const count = s.level <= 2 && !optional.length ? ` (${answers.length.toLocaleString('bn-BD')}টা আছে)` : '';
    add({
      ...base, id: id(`a-${part}`), type: 'pos_tap', mode: many ? 'all' : 'find', concept: 'pos.identify', ask: part, answers, optional, parts: [part],
      prompt: { en: text, bn: many || s.level > 2 ? `এই বাক্যের সব **${en(part)}** খুঁজে চাপ দাও।${count}` : `এই বাক্যে **${en(part)}** কোনটা? শব্দটায় চাপ দাও।` },
      explain: { bn: answers.map((k) => words[k].why).join('\n\n') },
    });
  }

  // Who describes whom.
  const describes = (t) => t.at >= 0 && (t.part === 'adj' || (t.part === 'adv' && ['manner', 'degree'].includes(t.kind)));
  words.forEach((t, k) => {
    if (!describes(t) || (t.part === 'adv' && helped)) return;
    add({
      ...base, id: id(`m${k + 1}`), type: 'pos_tap', mode: 'find', concept: 'pos.identify', ask: null, answers: [t.at], optional: [], parts: [t.label], mark: k,
      same: words.flatMap((o, j) => (j !== t.at && o.word.toLowerCase() === t.target.toLowerCase() ? [j] : [])), // "he was tired, he …": either he
      prompt: { en: text, bn: `**${t.word}** এই বাক্যে কোন শব্দটার বর্ণনা দিচ্ছে? সেই শব্দে চাপ দাও।` }, explain: { bn: t.why },
    });
  });
  words.forEach((v, k) => {
    if (v.part !== 'v' || helped) return;
    const by = words.flatMap((t, j) => (t.part === 'adv' && t.at === k && t.kind === 'manner' ? [j] : []));
    const others = words.filter((t) => t.part === 'adv').length - by.length;
    if (by.length !== 1 || !others) return; // only worth asking when another adverb could be mistaken for it
    add({
      ...base, id: id(`r${k + 1}`), type: 'pos_tap', mode: 'find', concept: 'pos.identify', ask: null, answers: by, optional: [], parts: ['adv'], mark: k,
      prompt: { en: text, bn: `**${v.word}** কাজটা কীভাবে হচ্ছে, তা কোন adverb সরাসরি বলছে? সেই শব্দে চাপ দাও।` }, explain: { bn: words[by[0]].why },
    });
  });

  const given = words.flatMap((t, k) => (hard(t) || (s.level === 1 && t.part === 'det') ? [k] : []));
  if (words.length - given.length >= 3) {
    add({
      ...base, id: id('b'), type: 'pos_label', mode: 'break', concept: 'pos.identify', given, choices: PARTS.filter((p) => p !== 'det' || s.level > 1),
      parts: [...new Set(words.filter((_, k) => !given.includes(k)).map((t) => t.label))],
      prompt: { en: text, bn: 'প্রতিটা শব্দের পদ বলো: শব্দে চাপ দাও, তারপর পদটা বাছো।' }, explain: { bn: words.map((t) => t.why).join('\n\n') },
    });
  }
});

/** The label of a marked word among these choices: the precise one (helping verb, gerund …) when it is offered. */
function labelIn(choices, t) {
  const fine = t.kind === 'aux' ? 'aux' : t.kind === 'modal' ? 'modal' : t.kind === 'inf' ? 'inf' : t.kind === 'gerund' ? 'gerund' : t.part === 'v' ? 'main' : t.part === 'x' ? 'part' : null;
  const hit = [fine, t.part, ...alsoOf(t)].find((l) => l && choices.includes(l));
  if (!hit) throw new Error(`no choice fits ${t.part}:${t.kind}`);
  return hit;
}
function parseLine([text, tag, bn], choices) {
  const words = text.split(' ');
  const at = words.findIndex((x) => x.includes('*'));
  const shown = words.map((x) => x.replaceAll('*', ''));
  const t = parseTag(tag);
  if (at < 0 || (t.target && !shown.some((x) => bare(x) === t.target))) throw new Error(`mark or "${t.target}" missing: ${text}`);
  const label = choices ? labelIn(choices, t) : t.part;
  return { words: shown, at, bn, label, also: alsoOf(t), why: whyOf(bare(shown[at]), label === 'det' && t.part === 'adj' ? { ...t, part: 'det' } : t) };
}

function addSet(id, mode, set, concept, prompt) {
  const answers = set.lines.map((l) => parseTag(l[1]).part);
  const choices = set.choices || (set.level > 2 ? [...PARTS] : nearChoices([...new Set(answers)]));
  const lines = set.lines.map((l) => parseLine(l, choices));
  add({
    id, type: 'pos_pair', mode, level: set.level, group: id.slice(2), concept, choices, lines, parts: [...new Set(lines.map((l) => l.label))],
    prompt: { en: lines.map((l) => l.words.join(' ')).join(' / '), bn: prompt }, explain: { bn: lines.map((l) => l.why).join('\n\n') },
  });
}
SAME.forEach((s, i) => addSet(`G-W-${pad(i + 1, 2)}`, 'same', s, 'pos.same_word_different_job', 'একই শব্দ, আলাদা কাজ। প্রতি বাক্যে দাগ দেওয়া শব্দটা কোন পদ?'));
TRAPS.forEach((s, i) => addSet(`G-X-${pad(i + 1, 2)}`, 'trap', s, s.concept, `প্রতি বাক্যে দাগ দেওয়া শব্দটা কী: ${s.choices.map(en).join(', না ')}?`));
PYQ.forEach((p, i) => {
  const line = parseLine(p.line, p.choices);
  add({
    id: `G-Y-${pad(i + 1, 2)}`, type: 'pos_name', mode: 'name', level: p.level, group: `Y-${pad(i + 1, 2)}`, concept: p.concept, exam: p.exam, words: line.words, bn: line.bn,
    at: line.at, answer: line.label, also: line.also, parts: [LABELS[line.label].base], choices: p.choices, tokens: null,
    prompt: { en: line.words.join(' '), bn: `**${bare(line.words[line.at])}** এই বাক্যে কোন পদ?` }, explain: { bn: line.why },
  });
});

const POS_ITEMS = new Map(items.map((it) => [it.id, it]));

module.exports = { POS_ITEMS, SENTENCES, SAME, TRAPS, PYQ, MODES, LEVELS, LABELS, PARTS, CONFUSED, pairKey, parseSentence, bare };
