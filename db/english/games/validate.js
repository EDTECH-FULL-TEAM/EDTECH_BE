'use strict';

/** Checks the games' own questions (part of `npm run english:check`). Returns a list of problems. */

const { CONCEPTS } = require('../concepts');
const { CHAPTERS } = require('../course');
const { VERBS, TRANSFORMS, STORIES } = require('./index');
const { POS_ITEMS, SENTENCES, SAME, TRAPS, LABELS, CONFUSED, MODES } = require('./pos');
const { grade, toPublic } = require('../../../src/services/english/pos.grading');
const { analyzeRules } = require('../../../src/services/english/ai/rules');
const { matches } = require('../../../src/services/english/normalize');

const BN = /[\u0980-\u09FF]/;

function validateGames() {
  const errors = [];
  const err = (at, message) => errors.push(`${at}: ${message}`);
  const concepts = new Set(CONCEPTS.filter((c) => !c.retired).map((c) => c.id));
  const chapters = new Set(CHAPTERS.map((c) => c.id));
  const ids = new Set();
  const clean = (at, text) => {
    const found = analyzeRules({ text }).errors[0];
    if (found) err(at, `the checker finds "${found.wrong}" in "${text}"`);
  };
  const basics = (it) => {
    if (ids.has(it.id)) err(it.id, 'duplicate id');
    ids.add(it.id);
    if (!concepts.has(it.concept)) err(it.id, `unknown concept ${it.concept}`);
    if (![1, 2, 3].includes(it.difficulty)) err(it.id, 'difficulty must be 1 to 3');
    if (!BN.test(it.prompt.bn || '') || !BN.test(it.explain.bn || '')) err(it.id, 'Bengali prompt and explanation needed');
    if (!it.accept.flat().length || it.accept.flat().some((a) => !a || BN.test(a))) err(it.id, 'accepted answers missing or not English');
  };

  for (const v of VERBS) {
    basics(v);
    if (v.accept.length !== 2 || !/^[a-z]+$/.test(v.prompt.en) || v.accept.flat().some((f) => !/^[a-z]+$/.test(f))) err(v.id, 'V1, V2 and V3 must be single words');
  }
  for (const c of TRANSFORMS) {
    if (!chapters.has(c.after)) err(c.id, `unknown chapter ${c.after}`);
    if (!BN.test(c.start.bn)) err(c.id, 'the first sentence needs its Bengali');
    clean(c.id, c.start.en);
    for (const it of c.items) {
      basics(it);
      for (const a of it.accept) {
        if (!/^[A-Z]/.test(a) || !/[.!?]["”]?$/.test(a)) err(it.id, `needs a capital and an end mark: ${a}`);
        clean(it.id, a);
      }
      if (matches(it.prompt.en, it.accept)) err(it.id, 'the unchanged sentence would be marked right');
    }
  }
  for (const s of STORIES) {
    if (!chapters.has(s.after)) err(s.id, `unknown chapter ${s.after}`);
    const gaps = s.items.filter((it) => it.type === 'gap');
    if ((s.text.match(/\{\d+\}/g) || []).join() !== gaps.map((_, i) => `{${i + 1}}`).join()) err(s.id, 'gaps and answers do not match');
    s.items.forEach(basics);
    gaps.forEach((it, i) => {
      if ((it.prompt.en.match(/___/g) || []).length !== 1) err(it.id, 'one ___ needed');
      for (const a of it.accept) clean(it.id, s.text.replace(/\{(\d+)\}/g, (m, k) => (Number(k) === i + 1 ? a : gaps[k - 1].accept[0])));
    });
    clean(s.id, s.items.at(-1).accept[0]);
  }
  validatePos({ err, clean, concepts, chapters });
  return errors;
}

/** Parts of Speech Detective. A label without an explanation, or with an unknown target, already stops the file from loading. */
function validatePos({ err, clean, concepts, chapters }) {
  const seen = new Set();
  const sentence = (at, text, bn) => {
    if (!/^[A-Z]/.test(text) || !/[.!?]$/.test(text)) err(at, `needs a capital and an end mark: ${text}`);
    if (!BN.test(bn)) err(at, 'Bengali meaning needed');
    if (seen.has(text)) err(at, `the same sentence twice: ${text}`);
    seen.add(text);
    clean(at, text);
  };
  SENTENCES.forEach((s, i) => sentence(`G-P-${i + 1}`, s.text.split(' ').map((w) => w.split('/')[0].replaceAll('_', ' ')).join(' '), s.bn));
  for (const set of [...SAME, ...TRAPS]) for (const [text, , bn] of set.lines) if (!seen.has(text.replaceAll('*', ''))) sentence(text, text.replaceAll('*', ''), bn);
  for (const set of SAME) {
    const marked = new Set(set.lines.map(([text]) => /\*(.+?)\*/.exec(text)[1].toLowerCase()));
    if (marked.size !== 1) err(set.lines[0][0], 'the marked word must be the same in every line');
  }
  const lessons = [...Object.values(LABELS), ...Object.values(CONFUSED)].map((x) => x.lesson);
  for (const id of lessons) if (!chapters.has(id.slice(0, 5))) err(id, 'unknown lesson');
  const right = {
    pos_name: (it) => ({ label: it.answer }), pos_tap: (it) => ({ picks: it.answers }),
    pos_label: (it) => ({ labels: it.tokens.map((t) => t.label) }), pos_pair: (it) => ({ labels: it.lines.map((l) => l.label) }),
  };
  for (const it of POS_ITEMS.values()) {
    if (!concepts.has(it.concept)) err(it.id, `unknown concept ${it.concept}`);
    if (!MODES.includes(it.mode)) err(it.id, `unknown mode ${it.mode}`);
    if (!grade(it, right[it.type](it)).correct) err(it.id, 'its own answer is marked wrong');
    if (it.type === 'pos_name' && !it.choices.includes(it.answer)) err(it.id, 'the answer is not among the choices');
    if (it.type === 'pos_pair' && new Set(it.lines.map((l) => l.label)).size < 2) err(it.id, 'every line has the same answer');
    const pub = toPublic(it);
    for (const key of ['answer', 'answers', 'also', 'tokens', 'optional', 'explain']) if (key in pub) err(it.id, `${key} is sent before answering`);
  }
}

module.exports = { validateGames };

if (require.main === module) {
  const errors = validateGames();
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`games: ${VERBS.length} verbs · ${TRANSFORMS.length} sentence chains · ${STORIES.length} stories · ${SENTENCES.length} labelled sentences, ${POS_ITEMS.size} questions on parts of speech · all valid`);
}
