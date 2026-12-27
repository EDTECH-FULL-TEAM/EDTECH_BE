'use strict';

/** Checks the games' own questions (part of `npm run english:check`). Returns a list of problems. */

const { CONCEPTS } = require('../concepts');
const { CHAPTERS } = require('../course');
const { VERBS, TRANSFORMS, STORIES } = require('./index');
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
  return errors;
}

module.exports = { validateGames };

if (require.main === module) {
  const errors = validateGames();
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`games: ${VERBS.length} verbs · ${TRANSFORMS.length} sentence chains · ${STORIES.length} stories · all valid`);
}
