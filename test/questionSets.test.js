'use strict';

/** The question sets written for this site (db/question_sets) and how their text is shown. */

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { Question } = require('../src/models');
const { convertExamStyleQuestion } = require('../src/services/importers/examStyleJson');
const { hiddenChaptersFor, hiddenFor, onlyForExams } = require('../src/services/examSubjects');
const { asPrinted, keepLines, withCode } = require('../src/utils/plainText');
const sets = require('../scripts/seedQuestionSets');

const files = sets.setFiles();
const all = files.map((f) => sets.readSet(f));

test('every set file is valid, and every chapter has enough questions', () => {
  for (const [i, set] of all.entries()) {
    assert.deepEqual(sets.checkSet(set, files[i]), []);
    assert.ok(set.questions.length >= 20, `${set.topic}: ${set.questions.length}`);
  }
  assert.deepEqual([...new Set(all.map((s) => s.subject))].sort(), ['agriculture', 'bengali', 'computer', 'english', 'gs', 'it', 'quant', 'reasoning']);
  const keys = all.flatMap((s) => s.questions.map((q) => sets.codeOf(q.k)));
  assert.equal(new Set(keys).size, keys.length, 'codes are unique across the sets');
});

test('no set question is ever a previous-year question; each one is a valid document', async () => {
  for (const set of all) {
    for (const q of set.questions) {
      const doc = sets.toQuestion(set, q);
      assert.equal(doc.provenance, 'ORIGINAL_PRACTICE');
      assert.equal(doc.pyq, undefined);
      assert.equal(doc.options.find((o) => o.oid === doc.correct_option_id).text.en, (set.code ? withCode : set.plain ? asPrinted : keepLines)(q.o[0]), doc.code);
      const error = await new Question(doc).validate().catch((e) => e);
      assert.equal(error, undefined, `${doc.code}: ${error?.message}`);
    }
  }
});

test('each Bengali passage has three questions with the same passage', () => {
  const by = new Map();
  for (const q of all.find((s) => s.topic === 'bn_passage').questions) by.set(q.p, [...(by.get(q.p) ?? []), q.q.bn.split('\n')[0]]);
  for (const [p, texts] of by) {
    assert.equal(texts.length, 3, p);
    assert.equal(new Set(texts).size, 1, p);
  }
});

test('checkSet refuses a repeated option, a repeated point, a missing explanation and source talk', () => {
  const good = { k: 'word-901', c: 'x', d: 2, q: { en: 'A?', bn: 'ক?' }, o: ['1', '2', '3', '4'], why: { en: 'w', bn: 'ব' } };
  const check = (...questions) => sets.checkSet({ subject: 'computer', topic: 'ms_word', questions }).join(' | ');
  assert.equal(check(good), '');
  assert.match(check({ ...good, o: ['1', '1', '3', '4'] }), /options repeat/);
  assert.match(check(good, { ...good, k: 'word-902', q: { en: 'B?', bn: 'খ?' } }), /repeated c/);
  assert.match(check({ ...good, why: { en: 'w' } }), /both languages/);
  assert.match(check({ ...good, why: { en: 'The textbook says', bn: 'ব' } }), /source/);
});

test('plain text: marks are escaped, line ends are kept, and an ordinary sentence is untouched', () => {
  assert.equal(asPrinted('What is 5 + 3 in cell B5?'), 'What is 5 + 3 in cell B5?');
  assert.equal(asPrinted('$B$5 and #####'), '\\$B\\$5 and \\#\\#\\#\\#\\#');
  assert.equal(asPrinted('1. One\n2. Two'), '1\\. One  \n2\\. Two');
  assert.equal(keepLines('a\nb\n\nc'), 'a  \nb\n\nc');
});

test('a real paper question marked plain keeps its code and is shown as printed', () => {
  const raw = require('../db/pyq/wbsetcl-oe-2023-shift-1.json').find((q) => q.plain && /ADDRESS/.test(JSON.stringify(q)));
  const shown = convertExamStyleQuestion(raw).doc;
  const unmarked = convertExamStyleQuestion({ ...raw, plain: undefined }).doc;
  assert.equal(shown.code, unmarked.code);
  assert.match(JSON.stringify(shown.options), /\\\\\$/, 'the $ signs are escaped');
});

test('Bengali, MS Office, Agriculture and IT stay out of the lists of students of other exams', () => {
  assert.deepEqual([...hiddenFor()].sort(), ['agriculture', 'bengali', 'computer', 'it']);
  assert.deepEqual([...hiddenFor({ targetExam: 'WBSETCL_OE' })].sort(), ['agriculture', 'it']);
  assert.deepEqual([...hiddenFor({ targetExam: 'ASRB_T3_T4_IT' })].sort(), ['bengali', 'computer']);
  assert.deepEqual([...hiddenFor({ targetExam: 'WBPSC_CLERKSHIP', answered: new Set(['computer']) })].sort(), ['agriculture', 'bengali', 'it']);
});

test('chapters one exam alone asks show only to its students, or once answered', () => {
  const math = ['quant.data_charts', 'quant.geometry', 'quant.trigonometry'];
  const pictures = ['reasoning.figure_reasoning', 'reasoning.venn_diagram'];
  const own = [...math, ...pictures];
  assert.deepEqual([...hiddenChaptersFor()].sort(), own);
  assert.deepEqual([...hiddenChaptersFor({ targetExam: 'ASRB_T3_T4_IT' })].sort(), pictures);
  assert.deepEqual([...hiddenChaptersFor({ targetExam: 'WBSETCL_OE' })].sort(), math);
  assert.deepEqual([...hiddenChaptersFor({ targetExam: 'SSC_CGL', answered: new Set(['quant.geometry']) })].sort(), ['quant.data_charts', 'quant.trigonometry', ...pictures]);
  assert.deepEqual(onlyForExams('quant', 'geometry'), ['ASRB_T3_T4_IT']);
  assert.deepEqual(onlyForExams('reasoning', 'venn_diagram'), ['WBSETCL_OE']);
  assert.equal(onlyForExams('quant', 'percentage'), null);
  assert.equal(onlyForExams('agriculture', 'ag_crops'), null, 'a whole subject has its own rule');
});

test('code in a question: the same program in both languages, and only marks outside it are escaped', () => {
  assert.equal(withCode('Is `a[*p]` < 5?\n```cpp\nint *p = &a[0];\n```\n* x'), 'Is `a[*p]` \\< 5?\n```cpp\nint *p = &a[0];\n```\n\\* x');
  let n = 0;
  for (const set of all.filter((s) => s.code)) {
    assert.equal(set.subject, 'it');
    for (const q of set.questions) {
      for (const text of [q.q.en, q.q.bn, q.why.en, q.why.bn, ...q.o, ...(q.obn ?? [])]) {
        const outside = text.replace(/```\w+\n[\s\S]*?\n```/g, '');
        assert.ok(!outside.includes('```') && (outside.match(/`/g) ?? []).length % 2 === 0, `${q.k}: open code mark`);
      }
      const code = (s) => [...s.matchAll(/```(?!text)\w+\n([\s\S]*?)\n```/g)].map((m) => m[1]);
      assert.deepEqual(code(q.q.bn), code(q.q.en), q.k);
      n += code(q.q.en).length;
    }
  }
  assert.ok(n > 100);
});

test('a chart in a question can be drawn: known type, one number for each label or class', () => {
  let n = 0;
  for (const set of all.filter((s) => !s.code)) {
    for (const q of set.questions) {
      for (const text of [q.q.en, q.q.bn].filter(Boolean)) {
        const block = /```chart\n([\s\S]*?)\n```/.exec(text)?.[1];
        assert.equal(Boolean(block), text.includes('```') && !text.includes('```figure'), q.k);
        if (!block) continue;
        n += 1;
        const c = JSON.parse(block);
        if (c.type === 'bar') for (const s of c.series) assert.equal(s.values.length, c.labels.length, q.k);
        else if (c.type === 'pie') {
          assert.equal(c.values.length, c.labels.length, q.k);
          assert.equal(c.values.reduce((a, v) => a + v, 0), c.unit === '%' ? 100 : 360, q.k);
          assert.ok(c.labels.length <= 6, q.k);
        } else {
          assert.ok(['histogram', 'polygon'].includes(c.type), q.k);
          assert.equal(c.edges.length, c.values.length + 1, q.k);
        }
      }
    }
  }
  assert.ok(n > 100);
});

test('a picture in a question: the same in both languages, only known shapes, four different answers in A to D order', () => {
  const figure = (d) => `Which one?\n\`\`\`figure\n${JSON.stringify(d)}\n\`\`\``;
  const square = (x) => ({ shapes: [{ k: 'r', x, y: 10, w: 20, h: 20 }] });
  const letters = ['Figure C', 'Figure A', 'Figure B', 'Figure D'];
  const problems = (d, o = letters, bn = d) => sets.checkSet({ subject: 'reasoning', topic: 'figure_reasoning', questions: [{
    k: 'x-001', c: 'x', d: 2, q: { en: figure(d), bn: figure(bn) }, o, obn: o.map((s) => s.replace('Figure', 'ছবি')), steps: [{ en: 'Look.', bn: 'দেখো।' }, { en: 'C.', bn: 'C।' }],
  }] }, 'x').filter((e) => /picture|Figure|shape/.test(e));
  const good = { panels: [square(1), { ask: true }], options: [square(5), square(15), square(25), square(35)] };
  assert.deepEqual(problems(good), []);
  assert.match(problems({ ...good, options: [square(5), square(5), square(25), square(35)] })[0], /4 different/);
  assert.match(problems({ ...good, panels: [{ shapes: [{ k: 'z' }] }] })[0], /shape/);
  assert.match(problems(good, letters, { ...good, panels: [square(2)] })[0], /different pictures/);
  assert.match(problems(good, ['1', '2', '3', '4'])[0], /Figure A/);
  const doc = sets.toQuestion({ subject: 'reasoning', topic: 'figure_reasoning' }, { k: 'x-001', c: 'x', d: 2, q: { en: figure(good), bn: figure(good) }, o: letters, steps: [] });
  assert.deepEqual(doc.options.map((o) => o.text.en), ['Figure A', 'Figure B', 'Figure C', 'Figure D']);
  assert.equal(doc.options.find((o) => o.oid === doc.correct_option_id).text.en, 'Figure C');
});

test('loading twice changes nothing; a question marked off is archived', async () => {
  const mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('question_sets'));
  try {
    await Question.init();
    const fs = require('node:fs');
    const path = require('node:path');
    const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'sets-'));
    const file = path.join(dir, 'ms_word.json');
    const word = { ...all.find((s) => s.topic === 'ms_word') };
    word.questions = word.questions.slice(0, 10);
    fs.writeFileSync(file, JSON.stringify(word));
    assert.equal((await sets.ensureQuestionSets({ files: [file] })).inserted, 10);
    assert.equal((await sets.ensureQuestionSets({ files: [file] })).skipped, 10);
    word.questions[0] = { ...word.questions[0], off: true };
    fs.writeFileSync(file, JSON.stringify(word));
    assert.equal((await sets.ensureQuestionSets({ files: [file] })).archived, 1);
    assert.equal(await Question.countDocuments({ status: 'PUBLISHED' }), 9);
    fs.rmSync(dir, { recursive: true });
  } finally {
    await mongoose.disconnect();
    await mongod.stop();
  }
});
