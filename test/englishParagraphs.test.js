'use strict';

/**
 * Paragraph practice (Sentence Builder): content rules, the no-AI explainer, and the API (open to guests; a signed-in
 * student's mistakes go to the notebook).
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { PARAGRAPHS } = require('../db/english/paragraphs');
const { PASSAGES } = require('../db/english/writing/passages');
const { CONCEPTS } = require('../db/english/concepts');
const { normalize, variants } = require('../src/services/english/normalize');
const { wordDiff } = require('../src/services/english/grading');
const { explainDiff, checkSentence } = require('../src/services/english/paragraph.service');

const BN = /[\u0980-\u09FF]/;

test('content: ids, levels, Bengali text, accepted answers and concepts', () => {
  const ids = new Set();
  const conceptIds = new Set(CONCEPTS.map((k) => k.id));
  for (const p of PARAGRAPHS) {
    assert.match(p.id, /^P-[EMHX]\d{2}$/, p.id);
    assert.ok(!ids.has(p.id), `duplicate ${p.id}`);
    ids.add(p.id);
    assert.equal(p.id[2], { easy: 'E', medium: 'M', hard: 'H', exam: 'X' }[p.level], `${p.id} level`);
    assert.ok(BN.test(p.title.bn) && p.title.en, `${p.id} title`);
    assert.ok(p.words.length >= 3, `${p.id} words`);
    assert.ok(p.sentences.length >= 4, `${p.id} sentences`);
    p.sentences.forEach((s, i) => {
      const at = `${p.id} #${i + 1}`;
      assert.ok(BN.test(s.bn) && BN.test(s.hint_bn), `${at} Bengali`);
      assert.ok(s.accept.length >= 1 && s.accept.every((a) => /^[A-Z"']/.test(a) && /[.!?]$/.test(a)), `${at} accept: capital and full stop`);
      assert.ok(!s.accept.some((a) => BN.test(a)), `${at} accept must be English`);
      const seen = new Set();
      for (const a of s.accept) {
        for (const v of variants(a)) {
          assert.ok(!seen.has(v), `${at} duplicate accepted answer "${a}"`);
          seen.add(v);
        }
      }
      assert.ok(conceptIds.has(s.concept), `${at} concept ${s.concept}`);
    });
  }
  assert.ok(PARAGRAPHS.length >= 24);
});

const explain = (given, right) => explainDiff(wordDiff(normalize(given), normalize(right)));

test('explainer: article, preposition, be, -s, spelling, word form, order, extra and missing words', () => {
  assert.equal(explain('My father is farmer.', 'My father is a farmer.')[0].kind, 'article');
  assert.equal(explain('I am proud on my school.', 'I am proud of my school.')[0].kind, 'preposition');
  assert.equal(explain('We came back to home.', 'We came back home.')[0].kind, 'preposition');
  assert.equal(explain('Our school very old.', 'Our school is very old.')[0].kind, 'be');
  assert.equal(explain('The people here is simple.', 'The people here are simple.')[0].kind, 'be');
  assert.equal(explain('He live next door.', 'He lives next door.')[0].kind, 'ending');
  assert.equal(explain('The compartmant was crowded.', 'The compartment was crowded.')[0].kind, 'spelling');
  assert.equal(explain('We buyed some fish.', 'We bought some fish.')[0].kind, 'word');
  assert.equal(explain('He has fully recover.', 'He has fully recovered.')[0].kind, 'form');
  assert.equal(explain('I my village love.', 'I love my village.')[0].kind, 'order');
  assert.equal(explain('We very bought fish.', 'We bought fish.')[0].kind, 'extra');
  assert.ok(explain('My father is farmer.', 'My father is a farmer.')[0].explain_bn.includes('"a"'));
});

test('check: right (any accepted way, case and full stop forgiven), close and wrong, with explanations', async () => {
  const ok = await checkSentence('P-E01', 1, 'my father is a farmer');
  assert.equal(ok.verdict, 'correct');
  assert.deepEqual(ok.mistakes, []);
  assert.ok(ok.tips.length >= 1, 'capital and full stop tips');
  assert.equal((await checkSentence('P-E01', 0, 'My family has five members.')).verdict, 'correct');

  const close = await checkSentence('P-E01', 1, 'My father is farmer.');
  assert.equal(close.verdict, 'close');
  assert.equal(close.answer, 'My father is a farmer.');
  assert.equal(close.mistakes[0].kind, 'article');
  assert.ok(close.lesson?.partId, 'a lesson to read');

  const wrong = await checkSentence('P-E02', 4, 'Village I much love.');
  assert.equal(wrong.verdict, 'wrong');
  assert.ok(wrong.mistakes.length > 0);

  const grammar = await checkSentence('P-E07', 1, 'He live next door to us.');
  assert.ok(grammar.mistakes.some((m) => m.right === 'lives'));

  await assert.rejects(checkSentence('P-E01', 99, 'x'), (e) => e.status === 404);
  await assert.rejects(checkSentence('P-Z01', 0, 'x'), (e) => e.status === 404);
});

let mongod;
let server;
let base;

test('api: list, read without answers, check as a guest; a signed-in mistake goes to the notebook', async (t) => {
  const { createApp } = require('../src/app');
  const models = require('../src/models');
  const statsBuffer = require('../src/services/questionStats.buffer');
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_paragraphs'));
  await Promise.all(['EnglishConceptState', 'EnglishMistake'].map((m) => models[m].init()));
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
  t.after(async () => {
    server?.close();
    await statsBuffer.stop();
    await mongoose.disconnect();
    await mongod?.stop();
  });
  const api = async (method, url, body, user) => {
    const res = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) }, body: body ? JSON.stringify(body) : undefined });
    return { status: res.status, body: await res.json() };
  };

  const list = await api('GET', '/paragraphs');
  assert.equal(list.status, 200);
  assert.deepEqual(list.body.data.levels, ['easy', 'medium', 'hard', 'exam', 'passage']);
  assert.equal(list.body.data.paragraphs.length, PARAGRAPHS.length + PASSAGES.length);

  const one = await api('GET', '/paragraphs/P-E01');
  assert.equal(one.status, 200);
  assert.ok(!JSON.stringify(one.body.data).includes('is a farmer'), 'no answers before checking');
  assert.equal(one.body.data.next.id, 'P-E02');
  assert.equal((await api('GET', '/paragraphs/P-Z01')).status, 400);
  assert.equal((await api('GET', '/paragraphs/P-E99')).status, 404);

  const guest = await api('POST', '/paragraphs/P-E01/check', { index: 1, text: 'My father is a farmer.' });
  assert.equal(guest.status, 200);
  assert.equal(guest.body.data.verdict, 'correct');

  const signed = await api('POST', '/paragraphs/P-E01/check', { index: 1, text: 'My father is farmer.' }, 'para_student');
  assert.equal(signed.body.data.verdict, 'close');
  const notebook = await models.EnglishMistake.find({ user_id: 'para_student' }).lean();
  assert.ok(notebook.some((m) => m.concept === 'article.a_an_sound' && m.source === 'sentence'));

  // A correct sentence counts as a written right answer; correcting a mistake the same day does not.
  await api('POST', '/paragraphs/P-E01/check', { index: 1, text: 'My father is a farmer.' }, 'para_right');
  await api('POST', '/paragraphs/P-E01/check', { index: 1, text: 'My father is a farmer.' }, 'para_student');
  const state = (user) => models.EnglishConceptState.findOne({ user_id: user, concept: 'article.a_an_sound' }).lean();
  const [good, fixed] = await Promise.all([state('para_right'), state('para_student')]);
  assert.deepEqual([good.right_days, good.written_days, good.correct], [1, 1, 1]);
  assert.deepEqual([fixed.right_days, fixed.written_days, fixed.correct, fixed.wrong], [0, 0, 1, 1]);

  const model = await api('GET', '/paragraphs/P-E01/model');
  assert.match(model.body.data.en, /My father is a farmer\./);
});
