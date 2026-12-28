'use strict';

/** Timed reading passages (improvement plan, Batch 8 step 2). */

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const { PASSAGES, READING_ITEMS } = require('../db/english/reading');
const GRAMMAR = require('../db/english/reading.grammar');
const PICTURES = require('../db/english/reading.pictures.json');
const { CONCEPTS } = require('../db/english/concepts');
const { buildReadiness } = require('../src/services/english/readiness.logic');
const { readiness } = require('../src/services/english/readiness.service');
const reading = require('../src/services/english/reading.service');
const quiz = require('../src/services/english/quiz.service');
const { EnglishAttempt, EnglishMistake } = require('../src/models');

let mongod;
before(async () => { mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri('reading')); });
after(async () => { await mongoose.disconnect(); await mongod.stop(); });

const answersFor = (q, wrong = []) => q.items.map((it) => {
  const right = it.options.indexOf(READING_ITEMS.get(it.id).options[READING_ITEMS.get(it.id).answer]);
  return { itemId: it.id, response: { choice: wrong.includes(it.id) ? (right + 1) % 4 : right } };
});

test('content: ids, six questions, four different options, real concepts, and quoted words are in the text', () => {
  const concepts = new Set(CONCEPTS.map((c) => c.id));
  assert.equal(READING_ITEMS.size, PASSAGES.length * 6);
  let longest = 0;
  for (const p of PASSAGES) {
    assert.match(p.id, /^R-\d\d$/);
    assert.ok(p.title.bn && p.title.en && ['easy', 'medium', 'exam'].includes(p.level) && p.minutes);
    const text = p.text.join(' ');
    assert.ok(!/[\u0980-\u09ff]/.test(text));
    for (const it of p.items) {
      assert.ok(concepts.has(it.concept), it.id);
      assert.equal(new Set(it.options).size, 4, it.id);
      assert.ok(it.options[it.answer] && /[\u0980-\u09ff]/.test(it.explain.bn), it.id);
      const word = it.prompt.en.match(/^The (?:word|phrase) "([^"]+)"/)?.[1];
      if (word) assert.ok(text.includes(word), `${it.id}: ${word}`);
      const n = it.options.map((o) => o.length);
      if (n[it.answer] > Math.max(...n.filter((_, i) => i !== it.answer))) longest += 1;
    }
  }
  assert.ok(longest <= READING_ITEMS.size * 0.35, `the right option is too often the longest: ${longest}`);
});

test('every passage names five grammar topics with a lesson, quoting its own words, and has a credited free picture', async () => {
  const { passages } = await reading.listReading(null);
  assert.deepEqual(Object.keys(GRAMMAR), PASSAGES.map((p) => p.id));
  assert.deepEqual(Object.keys(PICTURES).sort(), PASSAGES.map((p) => p.id));
  assert.equal(new Set(Object.values(PICTURES).map((x) => x.original)).size, PASSAGES.length, 'no picture twice');
  for (const [i, p] of PASSAGES.entries()) {
    const rows = GRAMMAR[p.id];
    assert.equal(rows.length, 5, p.id);
    assert.equal(new Set(rows.map((r) => r[0])).size, 5, p.id);
    for (const [concept, words, why] of rows) {
      assert.ok(p.text.some((t) => t.includes(words)), `${p.id}: ${words}`);
      assert.match(why, /[\u0980-\u09ff]/, `${p.id} ${concept}`);
    }
    assert.equal(passages[i].grammar.length, 5, `${p.id}: a topic has no lesson`);
    assert.ok(passages[i].grammar.every((g) => g.title.bn && g.parts.length && !g.words && !g.why));
    const pic = passages[i].picture;
    assert.equal(pic.src, `/reading/${p.id}.webp`); // a small copy in the frontend's public folder: Wikimedia refuses many photos at once
    assert.match(pic.original, /^https:\/\/upload\.wikimedia\.org\/[^?]+$/, p.id);
    assert.match(pic.page, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, p.id);
    assert.match(pic.license, /^(Public domain|CC0|CC BY(-SA)? \d\.\d)$/, p.id);
    assert.ok(pic.credit && /[\u0980-\u09ff]/.test(pic.alt), p.id);
  }
  const started = reading.startReading('R-12').grammar;
  assert.ok(started.every((g) => g.words && g.why));
});

test('a test goes out without answers, is timed by the server, and is saved with its passage and time', async () => {
  const t0 = Date.now();
  const q = reading.startReading('R-01', { now: t0 });
  assert.equal(q.mode, 'test');
  assert.ok(!/"answer"|"explain"/.test(JSON.stringify(q)));
  assert.throws(() => quiz.checkItem({ quizToken: q.quizToken, itemId: q.items[0].id, response: { choice: 0 } }), { code: 'CHECK_NOT_ALLOWED' });
  assert.throws(() => reading.startReading('R-99'), { code: 'READING_NOT_FOUND' });

  const r = await quiz.submitQuiz({ quizToken: q.quizToken, responses: answersFor(q, ['R-01-q2']) }, { userId: 'reader', now: t0 + 300000 });
  assert.equal(r.kind, 'reading');
  assert.equal(r.score.correct, 5);
  assert.ok(Math.abs(r.ms - 300000) < 1000);
  const doc = await EnglishAttempt.findById(r.attemptId).lean();
  assert.deepEqual([doc.kind, doc.passage, doc.part], ['reading', 'R-01', null]);
  const m = await EnglishMistake.findOne({ user_id: 'reader' }).lean();
  assert.match(m.prompt.bn, /The New Tea Stall/, 'the notebook says which passage');

  const again = reading.startReading('R-01', { now: t0 });
  await quiz.submitQuiz({ quizToken: again.quizToken, responses: answersFor(again) }, { userId: 'reader', now: t0 + 400000 });
  const mine = (await reading.listReading('reader')).passages[0];
  assert.deepEqual([mine.tries, mine.first.correct, mine.latest.correct], [2, 5, 6]);
  assert.equal((await reading.listReading(null)).passages[0].tries, 0);

  const row = (await readiness('reader')).skills.find((s) => s.id === 'reading');
  assert.deepEqual([row.ready, row.have, row.need], [false, 1, 3], 'a second try at one passage does not count');
});

test('readiness: reading needs three passages within the time, first tries only', () => {
  const read = (id, right, ms = 60000) => ({ at: new Date(), id, title: {}, right, total: 6, ms, minutes: 6 });
  const row = (reads) => buildReadiness({ reads, exam: 'police' }).skills.find((s) => s.id === 'reading');
  assert.equal(row([read('R-01', 6), read('R-02', 6), read('R-03', 6, 20 * 60000)]).ready, false);
  const r = row([read('R-01', 3), read('R-01', 6), read('R-02', 6), read('R-03', 6)]);
  assert.equal(r.percent, 83);
  assert.deepEqual(r.evidence.works.map((w) => w.not), [null, null, 'again', null]);
});
