'use strict';

/** The question sets written for this site (db/question_sets) and how their text is shown. */

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { Question } = require('../src/models');
const { convertExamStyleQuestion } = require('../src/services/importers/examStyleJson');
const { hiddenFor } = require('../src/services/examSubjects');
const { asPrinted, keepLines } = require('../src/utils/plainText');
const sets = require('../scripts/seedQuestionSets');

const files = sets.setFiles();
const all = files.map((f) => sets.readSet(f));

test('every set file is valid, and every chapter has enough questions', () => {
  for (const [i, set] of all.entries()) {
    assert.deepEqual(sets.checkSet(set, files[i]), []);
    assert.ok(set.questions.length >= 20, `${set.topic}: ${set.questions.length}`);
  }
  assert.deepEqual([...new Set(all.map((s) => s.subject))].sort(), ['bengali', 'computer', 'reasoning']);
  const keys = all.flatMap((s) => s.questions.map((q) => sets.codeOf(q.k)));
  assert.equal(new Set(keys).size, keys.length, 'codes are unique across the sets');
});

test('no set question is ever a previous-year question; each one is a valid document', async () => {
  for (const set of all) {
    for (const q of set.questions) {
      const doc = sets.toQuestion(set, q);
      assert.equal(doc.provenance, 'ORIGINAL_PRACTICE');
      assert.equal(doc.pyq, undefined);
      assert.equal(doc.options.find((o) => o.oid === doc.correct_option_id).text.en, (set.plain ? asPrinted : keepLines)(q.o[0]), doc.code);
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

test('Bengali and MS Office stay out of the lists of students of other exams', () => {
  assert.deepEqual([...hiddenFor()].sort(), ['bengali', 'computer']);
  assert.equal(hiddenFor({ targetExam: 'WBSETCL_OE' }).size, 0);
  assert.deepEqual([...hiddenFor({ targetExam: 'WBPSC_CLERKSHIP', answered: new Set(['computer']) })], ['bengali']);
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
