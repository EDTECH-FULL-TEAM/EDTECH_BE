'use strict';

/**
 * English Book API (/api/v1/english): table of contents, chapters, parts and reading progress.
 * Content comes from a fixture folder: L0-05 (published, 2 parts), L0-06 (published, 1 part), L2-02 (draft).
 */

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

process.env.ENGLISH_CHAPTERS_DIR = writeFixtureDir([
  fixtureChapter({ id: 'L0-05', status: 'PUBLISHED', parts: 2 }),
  fixtureChapter({ id: 'L0-06', status: 'PUBLISHED', parts: 1, concept: 'sentence.be_complement' }),
  fixtureChapter({ id: 'L2-02', status: 'DRAFT', parts: 1, concept: 'tense.present_simple.positive' }),
]);

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const { EnglishProgress } = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const content = require('../src/services/english/content');

let mongod;
let server;
let base;

async function api(method, url, body, user = 'student_e') {
  const res = await fetch(base + url, {
    method,
    headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json(), cache: res.headers.get('cache-control') };
}

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_api'));
  await EnglishProgress.init();
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
});

test('fixture content loads without errors', () => {
  assert.deepEqual(content.load().errors, []);
});

test('course lists all 98 chapters; only published ones are available, nothing is locked', async () => {
  const { status, body, cache } = await api('GET', '/course', null, null);
  assert.equal(status, 200);
  assert.match(cache, /public/);
  const chapters = body.data.levels.flatMap((l) => l.chapters);
  assert.equal(body.data.levels.length, 7);
  assert.equal(chapters.length, 98);
  assert.deepEqual(chapters.filter((c) => c.available).map((c) => c.id), ['L0-05', 'L0-06']);
  assert.deepEqual(body.data.totals, { chapters: 98, available: 2, parts: 3 });
  const l005 = chapters.find((c) => c.id === 'L0-05');
  assert.deepEqual(l005.parts.map((p) => p.id), ['L0-05-p01', 'L0-05-p02']);
  assert.equal(chapters.find((c) => c.id === 'L2-02').available, false, 'a draft is hidden from students');
  assert.ok(!JSON.stringify(body).includes('"items"'), 'no practice items in the course list');
});

test('a chapter overview: parts, concepts, neighbours; an unwritten chapter is "coming soon", an unknown one 404', async () => {
  const { body } = await api('GET', '/chapters/L0-05');
  assert.equal(body.data.available, true);
  assert.equal(body.data.title.en, 'Subject, Verb and Object');
  assert.equal(body.data.parts.length, 2);
  assert.equal(body.data.parts[0].itemCount, 13);
  assert.equal(body.data.parts[0].concepts[0].id, 'svo.order');
  assert.equal(body.data.previous.id, 'L0-04');
  assert.equal(body.data.next.id, 'L0-06');
  assert.deepEqual(body.data.examTopics.map((t) => t.code), ['sentence_basics']);
  assert.match(body.data.examTopics[0].title.bn, /[\u0980-\u09FF]/);

  const soon = await api('GET', '/chapters/L1-01');
  assert.equal(soon.status, 200);
  assert.equal(soon.body.data.available, false);
  assert.deepEqual(soon.body.data.parts, []);

  assert.equal((await api('GET', '/chapters/L9-01')).status, 400);
  assert.equal((await api('GET', '/chapters/L6-99')).status, 404);
});

test('a part has all teaching content but never its answers; previous / next cross chapters', async () => {
  const { status, body } = await api('GET', '/parts/L0-05-p02');
  assert.equal(status, 200);
  const p = body.data;
  assert.equal(p.number, 2);
  assert.equal(p.of, 2);
  for (const f of ['learn', 'why', 'concept', 'explain', 'realLife']) assert.ok(p[f], f);
  assert.equal(p.examples.length, 6);
  assert.equal(p.itemCount, 13);
  assert.equal(p.items, undefined);
  for (const secret of ['"accept"', '"answer"', '"whyWrong"', '"fix"']) assert.ok(!JSON.stringify(body).includes(secret), `${secret} leaked`);
  assert.equal(p.previous.id, 'L0-05-p01');
  assert.equal(p.next.id, 'L0-06-p01');
  assert.equal(p.next.chapterTitle.en, 'Basic Sentence Structure');

  assert.equal((await api('GET', '/parts/L2-02-p01')).status, 404, 'draft parts are hidden');
  assert.equal((await api('GET', '/parts/L0-05-p09')).status, 404);
});

test('drafts are visible in preview (owner reading new content)', () => {
  assert.equal(content.getPart('L2-02-p01', { preview: true }).chapter.draft, true);
  assert.equal(content.getCourse({ preview: true }).totals.available, 3);
  assert.equal(content.getPart('L2-02-p01'), null);
});

test('progress needs sign-in', async () => {
  assert.equal((await api('GET', '/progress', null, null)).status, 401);
  assert.equal((await api('PUT', '/progress', { parts: [] }, null)).status, 401);
});

test('progress: complete, bookmark, last part; suggested next; unknown parts ignored', async () => {
  const empty = await api('GET', '/progress');
  assert.equal(empty.status, 200);
  assert.deepEqual(empty.body.data.summary, { completed: 0, total: 3, byChapter: { 'L0-05': { completed: 0, total: 2 }, 'L0-06': { completed: 0, total: 1 } }, bookmarks: [], suggestedNext: 'L0-05-p01' });

  // Free navigation: completing a later part first is allowed.
  const saved = await api('PUT', '/progress', {
    parts: [{ id: 'L0-06-p01', completed: true, seen: true }, { id: 'L0-05-p02', bookmarked: true }, { id: 'L2-02-p01', completed: true }, { id: 'L0-05-p07', completed: true }],
    last: 'L0-06-p01',
  });
  assert.equal(saved.status, 200);
  const d = saved.body.data;
  assert.deepEqual(d.ignored.sort(), ['L0-05-p07', 'L2-02-p01']);
  assert.equal(d.summary.completed, 1);
  assert.deepEqual(d.summary.byChapter['L0-06'], { completed: 1, total: 1 });
  assert.deepEqual(d.summary.bookmarks, ['L0-05-p02']);
  assert.equal(d.summary.suggestedNext, 'L0-05-p01');
  assert.equal(d.last.part, 'L0-06-p01');
  assert.ok(d.parts['L0-06-p01'].completedAt);
  assert.ok(d.parts['L0-06-p01'].lastSeenAt);

  // Un-complete and un-bookmark.
  const undone = await api('PUT', '/progress', { parts: [{ id: 'L0-06-p01', completed: false }, { id: 'L0-05-p02', bookmarked: false }] });
  assert.equal(undone.body.data.summary.completed, 0);
  assert.deepEqual(undone.body.data.summary.bookmarks, []);
  assert.equal(undone.body.data.last.part, 'L0-06-p01', 'last part is kept');

  // Another student's progress is separate.
  assert.equal((await api('GET', '/progress', null, 'student_other')).body.data.summary.completed, 0);
});

test('guest merge keeps the earliest real completion time and refuses future times', async () => {
  const user = 'student_merge';
  const early = '2026-12-01T10:00:00.000Z';
  await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true }] }, user);
  const merged = await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completed: true, completedAt: early }, { id: 'L0-05-p02', completed: true, completedAt: '2099-01-01T00:00:00.000Z' }] }, user);
  const parts = merged.body.data.parts;
  assert.equal(new Date(parts['L0-05-p01'].completedAt).toISOString(), early);
  assert.ok(new Date(parts['L0-05-p02'].completedAt) <= new Date(), 'a future time becomes now');
  assert.equal(await EnglishProgress.countDocuments({ user_id: user }), 1);
});

test('invalid progress input is rejected', async () => {
  assert.equal((await api('PUT', '/progress', { parts: [{ id: 'bad id', completed: true }] })).status, 400);
  assert.equal((await api('PUT', '/progress', { parts: [{ id: 'L0-05-p01', completedAt: 'yesterday' }] })).status, 400);
  assert.equal((await api('PUT', '/progress', { last: 'L0-05' })).status, 400);
});
