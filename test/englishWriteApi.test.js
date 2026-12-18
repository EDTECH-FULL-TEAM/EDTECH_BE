'use strict';

/**
 * Sentence Builder API (/api/v1/english/write): analysis with the fake AI provider, daily quota per student and for
 * the app, the rules fallback, learning-loop records (concept state, mistake notebook), history and stats.
 */

process.env.AI_PROVIDER = 'fake';
process.env.AI_DAILY_LIMIT_PER_USER = '2';
process.env.AI_DAILY_LIMIT_GLOBAL = '3';

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

process.env.ENGLISH_CHAPTERS_DIR = writeFixtureDir([
  fixtureChapter({ id: 'L2-02', status: 'PUBLISHED', parts: 1, concept: 'tense.present_simple.third_person_s' }),
]);

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const models = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const { dayOf } = require('../src/services/english/quota.service');

const { EnglishConceptState, EnglishMistake, EnglishAiUsage, EnglishSubmission } = models;
let mongod;
let server;
let base;

async function api(method, url, body, user) {
  const res = await fetch(base + url, {
    method,
    headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json(), cache: res.headers.get('cache-control') };
}

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_write'));
  await Promise.all(['EnglishConceptState', 'EnglishMistake', 'EnglishAiUsage', 'EnglishSubmission', 'EnglishAiCache'].map((m) => models[m].init()));
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

test('write: sign-in needed; input is checked', async () => {
  assert.equal((await api('POST', '/write/analyze', { text: 'He go home.' }, null)).status, 401);
  const u = 'w_input';
  assert.equal((await api('POST', '/write/analyze', { text: ' ' }, u)).status, 400);
  assert.equal((await api('POST', '/write/analyze', { mode: 'poem', text: 'Hello there.' }, u)).status, 400);
  assert.equal((await api('POST', '/write/analyze', { mode: 'sentence', text: 'a '.repeat(800) }, u)).status, 400, 'over 1500 characters for a sentence');
  assert.equal(await EnglishSubmission.countDocuments({ user_id: u }), 0);
});

test('write: an analysis feeds the notebook and revision; cached answers are free; the quota falls back to rules', async () => {
  const u = 'w_student';
  const first = await api('POST', '/write/analyze', { text: 'he go to school every day' }, u);
  assert.equal(first.status, 200);
  assert.match(first.cache, /no-store/);
  const d = first.body.data;
  assert.equal(d.source, 'ai');
  assert.equal(d.model, 'fake');
  assert.equal(d.cached, false);
  assert.equal(d.analysis.corrected, 'He goes to school every day.');
  assert.equal(d.analysis.original, 'he go to school every day');
  assert.deepEqual(d.usage, { used: 1, limit: 2, left: 1 });
  const lesson = d.lessons.find((l) => l.id === 'tense.present_simple.third_person_s');
  assert.deepEqual(lesson.lesson, { partId: 'L2-02-p01', chapterId: 'L2-02' });
  assert.ok(lesson.title.bn);

  const state = await EnglishConceptState.findOne({ user_id: u, concept: 'tense.present_simple.third_person_s' }).lean();
  assert.equal(state.wrong, 1);
  const book = (await api('GET', '/mistakes', null, u)).body.data;
  const m = book.items.find((it) => it.source === 'sentence' && it.wrong === 'go');
  assert.equal(m.right, 'goes');
  assert.equal(m.prompt.en, 'he go to school every day');
  assert.deepEqual(m.lesson, { partId: 'L2-02-p01', chapterId: 'L2-02' });

  const again = (await api('POST', '/write/analyze', { text: 'he go to school every day' }, u)).body.data;
  assert.equal(again.cached, true);
  assert.equal(again.usage.used, 1, 'a cached answer does not use the quota');
  assert.equal((await EnglishMistake.findOne({ user_id: u, source: 'sentence', text_wrong: 'go' }).lean()).count, 2);

  assert.equal((await api('POST', '/write/analyze', { text: 'She is happy.' }, u)).body.data.usage.used, 2);
  const over = (await api('POST', '/write/analyze', { text: 'They goes home.' }, u)).body.data;
  assert.deepEqual([over.source, over.reason], ['rules', 'USER_QUOTA']);
  assert.equal(over.analysis.corrected, 'They go home.', 'the rules check still helps');
  assert.equal(over.usage.left, 0);
});

test('write: the app-wide daily cap is shared, and a refused call is not counted against the student', async () => {
  // w_student used 2 of the global 3 above.
  const a = (await api('POST', '/write/analyze', { text: 'We plays cricket.' }, 'w_other')).body.data;
  assert.equal(a.source, 'ai');
  const b = (await api('POST', '/write/analyze', { text: 'I has a pen.' }, 'w_other')).body.data;
  assert.deepEqual([b.source, b.reason], ['rules', 'GLOBAL_QUOTA']);
  assert.equal(b.usage.used, 1, 'the student keeps the unused call');
  const day = dayOf();
  assert.equal((await EnglishAiUsage.findOne({ user_id: '*', day }).lean()).calls, 3);
});

test('write: history, one submission (owner only) and stats', async () => {
  const u = 'w_student';
  const list = (await api('GET', '/write/history', null, u)).body.data;
  assert.equal(list.length, 4);
  assert.equal(list[0].text, 'They goes home.', 'newest first');
  assert.equal(list[0].source, 'rules');
  assert.ok(list.every((s) => !('analysis' in s)));

  const one = await api('GET', `/write/${list[0].id}`, null, u);
  assert.equal(one.status, 200);
  assert.equal(one.body.data.analysis.corrected, 'They go home.');
  assert.equal((await api('GET', `/write/${list[0].id}`, null, 'w_other')).status, 404);
  assert.equal((await api('GET', '/write/nope', null, u)).status, 404);

  const stats = (await api('GET', '/write/stats', null, u)).body.data;
  assert.equal(stats.total, 4);
  assert.equal(stats.errorFree, 25, 'one of four had no errors');
  assert.equal(stats.frequent[0].id, 'tense.present_simple.third_person_s');
  assert.equal(stats.frequent[0].count, 3);
  assert.deepEqual(stats.usage, { used: 2, limit: 2, left: 0 });
  assert.ok(stats.errorsPer100Words.latest > 0);
  assert.equal((await api('GET', '/write/stats', null, null)).status, 401);
});

test('quiz ai-check: a non-matching typed answer in practice goes to the Sentence Builder with the question', async () => {
  const u = 'w_quiz';
  const q = (await api('POST', '/quiz/part', { partId: 'L2-02-p01', mode: 'practice', size: 15 }, u)).body.data;
  const tr = q.items.find((it) => it.type === 'translate' && it.prompt.bn.includes('জল')); // accept: I drink water.
  const mcq = q.items.find((it) => it.type === 'mcq');
  const body = { quizToken: q.quizToken, itemId: tr.id, text: 'I am drinking water.' };
  assert.equal((await api('POST', '/quiz/ai-check', body, null)).status, 401);

  const r = await api('POST', '/quiz/ai-check', body, u);
  assert.equal(r.status, 200);
  // The app-wide cap (3) was used up by the tests above, so the basic check answers; the flow is the same.
  assert.deepEqual([r.body.data.source, r.body.data.reason], ['rules', 'GLOBAL_QUOTA']);
  const saved = await EnglishSubmission.findById(r.body.data.id).lean();
  assert.equal(saved.mode, 'translate');
  assert.match(saved.task, /আমি জল খাই/);
  assert.match(saved.task, /Reference answers.*I drink water\./);

  const right = await api('POST', '/quiz/ai-check', { ...body, text: 'I drink water.' }, u);
  assert.equal(right.body.error.code, 'ANSWER_ALREADY_RIGHT');
  assert.equal((await api('POST', '/quiz/ai-check', { ...body, itemId: mcq.id }, u)).body.error.code, 'AI_CHECK_NOT_AVAILABLE');
  const test = (await api('POST', '/quiz/part', { partId: 'L2-02-p01', mode: 'test' }, u)).body.data;
  const t2 = test.items.find((it) => it.type === 'translate');
  assert.equal((await api('POST', '/quiz/ai-check', { quizToken: test.quizToken, itemId: t2.id, text: 'x y' }, u)).status, 403);
});

test('write: deep false is the free rules check — no AI call, no quota used', async () => {
  const u = 'w_basic_first';
  const r = await api('POST', '/write/analyze', { text: 'she go to market', deep: false }, u);
  assert.equal(r.status, 200);
  assert.deepEqual([r.body.data.source, r.body.data.reason], ['rules', 'basic_first']);
  assert.ok(r.body.data.analysis.errors.some((e) => e.right === 'goes'));
  assert.equal(await EnglishAiUsage.countDocuments({ user_id: u }), 0);
});
