'use strict';

/** Checks the writing path's content (part of `npm run english:check`). Returns a list of problems. */

const { CONCEPTS } = require('../concepts');
const { SENTENCE_TASKS } = require('./sentences');
const { PARAGRAPH_TASKS } = require('./paragraphs');
const { REPORT_TASKS } = require('./reports');
const { PASSAGES } = require('./passages');
const { INDEPENDENT_TASKS } = require('./independent');
const { PRECIS_TASKS } = require('./precis');
const { PAPERS } = require('./papers');
const { checkPrecis } = require('../../../src/services/english/precis.logic');
const { checkReport, checkStructure, countWords, usesPoint } = require('../../../src/services/english/report.logic');
const { analyzeRules } = require('../../../src/services/english/ai/rules');
const { variants, matches } = require('../../../src/services/english/normalize');

const BN = /[\u0980-\u09FF]/;
const W5H1 = ['what', 'where', 'when', 'who', 'why', 'how'];
const text = (x) => typeof x === 'string' && x.trim().length > 0;
const bn = (x) => text(x) && BN.test(x);
const en = (x) => text(x) && !BN.test(x);

function validateWriting() {
  const errors = [];
  const err = (at, message) => errors.push(`${at}: ${message}`);
  const concepts = new Set(CONCEPTS.filter((c) => !c.retired).map((c) => c.id));
  const ids = new Set();

  const basics = (t, stage) => {
    if (stage && !new RegExp(`^W${stage}-\\d{2}$`).test(t.id)) err(t.id, `id does not match stage ${stage}`);
    if (ids.has(t.id)) err(t.id, 'duplicate id');
    ids.add(t.id);
    if (!en(t.title?.en) || !bn(t.title?.bn) || !en(t.topic?.en) || !bn(t.topic?.bn)) err(t.id, 'title and topic need en and bn');
    if (!bn(t.situation_bn)) err(t.id, 'situation_bn missing');
    if (!(t.minutes > 0)) err(t.id, 'minutes missing');
    for (const w of t.words?.length ? t.words : t.help || []) if (!bn(w.bn) || !en(w.en)) err(t.id, `word help ${JSON.stringify(w)}`);
  };
  const accepted = (at, s) => {
    if (!bn(s.bn) || !bn(s.hint_bn)) err(at, 'Bengali sentence and hint needed');
    if (!concepts.has(s.concept)) err(at, `unknown concept ${s.concept}`);
    if (!(s.accept?.length >= 3)) err(at, 'at least 3 accepted answers');
    for (const a of s.accept || []) {
      if (!/^[A-Z0-9"']/.test(a) || !/[.!?]["']?$/.test(a) || BN.test(a)) err(at, `accepted answer needs a capital and an end mark: ${a}`);
      const found = analyzeRules({ text: a }).errors;
      if (found.length) err(at, `the checker finds "${found[0].wrong}" in "${a}"`);
    }
  };
  const points = (t) => {
    t.points.forEach((p, i) => {
      if (!bn(p.bn) || !en(p.en)) err(t.id, `point ${i} needs bn and en`);
      if (p.w !== null && p.w !== undefined && !W5H1.includes(p.w)) err(t.id, `point ${i}: w ${p.w}`);
      if (!p.keys?.length || p.keys.some((g) => !g.length)) err(t.id, `point ${i}: keys missing`);
    });
  };
  const passes = (t, r) => {
    r.checks.filter((c) => !c.ok).forEach((c) => err(t.id, `the model fails "${c.id}"`));
    r.points.filter((p) => !p.ok).forEach((p) => err(t.id, `the model does not use point ${p.index}`));
    r.errors.forEach((e) => err(t.id, `the checker finds "${e.wrong}" in the model`));
  };

  for (const t of SENTENCE_TASKS) {
    basics(t, t.stage);
    if (!bn(t.pattern_bn)) err(t.id, 'pattern_bn missing');
    t.prompts.forEach((p, i) => {
      accepted(`${t.id}-${i}`, p);
      if (t.stage === 2 && !en(p.en)) err(t.id, `prompt ${i}: the two sentences are missing`);
    });
  }
  for (const t of PARAGRAPH_TASKS) {
    basics(t, t.stage);
    points(t);
    if (t.kind === 'structure') {
      passes(t, checkStructure(t, t.model));
      if (t.facts?.length < 5 || !text(t.sample?.lead)) err(t.id, 'facts and a labelled sample are needed');
    } else {
      passes(t, checkReport(t, t.model));
      if (!en(t.topicSentence) || !(t.questions_bn?.length >= 4)) err(t.id, 'topic sentence and questions needed');
    }
  }
  for (const t of REPORT_TASKS) {
    basics(t, 5);
    points(t);
    if (!['newspaper', 'official'].includes(t.kind)) err(t.id, `kind ${t.kind}`);
    if (t.words.max > 220) err(t.id, 'longer than any exam asks');
    if (!(t.starters?.length >= 4) || !(t.outline_bn?.length >= 4) || !(t.questions_bn?.length >= 5)) err(t.id, 'starters, outline and questions needed');
    passes(t, checkReport(t, t.model));
  }
  const report = (t) => {
    points(t);
    if (!['newspaper', 'official'].includes(t.kind)) err(t.id, `kind ${t.kind}`);
    if (!(t.points.length >= 6)) err(t.id, 'at least 6 points');
    if (!t.points.some((p) => p.w === 'what') || !t.points.some((p) => p.w === 'where') || !t.points.some((p) => p.w === 'when')) err(t.id, 'points for what, where and when are needed');
    if (!(t.words?.min > 0) || t.words.max > 220) err(t.id, 'words');
    if (!(t.notes_bn?.length >= 3) || !t.notes_bn.every(bn)) err(t.id, 'notes_bn: at least 3');
    if (!t.reporter?.date || !(t.kind === 'official' ? t.reporter.to && t.reporter.from : t.reporter.place)) err(t.id, 'reporter');
    passes(t, checkReport(t, t.model));
  };
  const precis = (t, min, max) => {
    points(t);
    const n = countWords(t.source || '');
    if (n < min || n > max) err(t.id, `source has ${n} words, ${min}-${max} wanted`);
    if (BN.test(t.source)) err(t.id, 'source must be English');
    if (!(t.points.length >= 4)) err(t.id, 'at least 4 main ideas');
    t.points.forEach((p, i) => { if (!checkReport({ kind: 'paragraph', points: [p] }, t.source).points[0].ok) err(t.id, `idea ${i} is not found in the passage`); });
    if (!(t.notes_bn?.length >= 3) || !t.notes_bn.every(bn)) err(t.id, 'notes_bn: at least 3');
    for (const e of analyzeRules({ text: t.source }).errors) err(t.id, `the checker finds "${e.wrong}" in the passage`);
    passes(t, checkPrecis(t, { headline: t.model.title, text: t.model.text }));
  };
  const passage = (p, min, max) => {
    const words = countWords(p.sentences.map((s) => s.accept[0]).join(' '));
    if (words < min || words > max) err(p.id, `${words} words, ${min}-${max} wanted`);
    p.sentences.forEach((s, i) => {
      accepted(`${p.id}-${i}`, s);
      const seen = new Set();
      for (const a of s.accept) {
        if ([...variants(a)].some((v) => seen.has(v))) err(`${p.id}-${i}`, `duplicate accepted answer "${a}"`);
        variants(a).forEach((v) => seen.add(v));
      }
    });
  };
  const usage = (t) => t.items.forEach((x, i) => {
    const at = `${t.id}-${i}`;
    if (!['word', 'fix', 'sentence'].includes(x.type)) err(at, `type ${x.type}`);
    if (!bn(x.bn) || !bn(x.why_bn)) err(at, 'bn and why_bn needed');
    if (!concepts.has(x.concept)) err(at, `unknown concept ${x.concept}`);
    if (!x.accept?.length || x.accept.some((a) => !en(a))) err(at, 'accept missing');
    if (x.type !== 'sentence' && !en(x.en)) err(at, 'en missing');
    if (x.type === 'fix' && matches(x.en, x.accept)) err(at, 'the wrong sentence is also accepted');
    if (x.type === 'sentence' && (!en(x.key) || !x.accept.every((a) => usesPoint(a, [x.key.split('/').map((k) => k.trim())])))) err(at, 'key missing, or a sample does not use it');
    if (x.type !== 'word') for (const a of x.accept) for (const e of analyzeRules({ text: a }).errors) err(at, `the checker finds "${e.wrong}" in "${a}"`);
  });

  for (const t of INDEPENDENT_TASKS) { basics(t, 6); report(t); }
  for (const t of PRECIS_TASKS) { basics(t, 7); precis(t, 90, 300); }
  for (const p of PAPERS) {
    if (!/^X-[CMP]\d$/.test(p.id) || ids.has(p.id)) err(p.id, 'id');
    ids.add(p.id);
    if (!en(p.title?.en) || !bn(p.title?.bn) || !bn(p.note_bn)) err(p.id, 'title and note_bn');
    if (p.sections.reduce((n, s) => n + s.marks, 0) !== p.marks) err(p.id, 'marks do not add up');
    if (p.sections.reduce((n, s) => n + s.minutes, 0) !== p.minutes) err(p.id, 'minutes do not add up');
    p.sections.forEach((s, i) => s.tasks.forEach((t, k) => {
      if (t.id !== `${p.id}-${i + 1}${s.tasks.length > 1 ? 'ab'[k] : ''}`) err(t.id, `id should be ${p.id}-${i + 1}${s.tasks.length > 1 ? 'ab'[k] : ''}`);
      if (!en(t.title?.en) || !bn(t.title?.bn)) err(t.id, 'title');
      if (['newspaper', 'official'].includes(t.kind)) report(t);
      else if (t.kind === 'precis') precis(t, 120, 300);
      else if (t.kind === 'passage') passage(t, 70, 125);
      else if (t.kind === 'usage') usage(t);
      else err(t.id, `kind ${t.kind}`);
    }));
  }
  for (const p of PASSAGES) {
    if (!/^P-T\d{2}$/.test(p.id) || p.level !== 'passage') err(p.id, 'id or level');
    if (ids.has(p.id)) err(p.id, 'duplicate id');
    ids.add(p.id);
    passage(p, 90, 125);
  }
  return errors;
}

module.exports = { validateWriting };

if (require.main === module) {
  // `node validate.js W6-01 X-C` lists only the problems of ids that start so.
  const only = process.argv.slice(2);
  const errors = validateWriting().filter((e) => !only.length || only.some((x) => e.startsWith(x)));
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  console.log(`writing path: ${SENTENCE_TASKS.length + PARAGRAPH_TASKS.length + REPORT_TASKS.length + INDEPENDENT_TASKS.length + PRECIS_TASKS.length} tasks · ${PAPERS.length} papers · ${PASSAGES.length} passages · ${errors.length ? `${errors.length} error(s)` : 'all valid'}`);
  if (errors.length) process.exitCode = 1;
}
