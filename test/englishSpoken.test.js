'use strict';

/**
 * Spoken English: the module format validator (db/english/spoken.js), the real content, and the API
 * (/api/v1/english/spoken) against a fixture folder with a PUBLISHED copy of S1-01 and a DRAFT copy of S1-02.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const REAL = path.join(__dirname, '../db/english/spoken');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'english-spoken-'));
fs.writeFileSync(path.join(dir, 'S1-01-greetings.js'), `module.exports = { ...require(${JSON.stringify(path.join(REAL, 'S1-01-greetings.js'))}), status: 'PUBLISHED', review: { by: 'test', at: '2026-12-16' } };`);
fs.writeFileSync(path.join(dir, 'S1-02-introducing-yourself.js'), `module.exports = { ...require(${JSON.stringify(path.join(REAL, 'S1-02-introducing-yourself.js'))}), status: 'DRAFT', review: undefined };`);
process.env.ENGLISH_SPOKEN_DIR = dir;

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const { EnglishSpokenProgress } = require('../src/models');
const statsBuffer = require('../src/services/questionStats.buffer');
const { validateSpokenModule, validateAllSpoken, loadSpokenFiles, lessonMinutes, MIN_MINUTES, SPOKEN_MODULES } = require('../db/english/spoken');

const S101 = require('../db/english/spoken/S1-01-greetings');
const S204 = require('../db/english/spoken/S2-04-shopping');
const S206 = require('../db/english/spoken/S2-06-directions');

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
  await mongoose.connect(mongod.getUri('english_spoken'));
  await EnglishSpokenProgress.init();
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/v1/english`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
  fs.rmSync(dir, { recursive: true, force: true });
});

test('spoken content: the outline has 23 modules in 4 levels and every written module is valid', () => {
  assert.equal(SPOKEN_MODULES.length, 23);
  assert.deepEqual([...new Set(SPOKEN_MODULES.map((m) => m.level))], ['S1', 'S2', 'S3', 'S4']);
  assert.deepEqual(validateAllSpoken(), []);
});

test('remaining S2-S4 chapters are substantial and published', () => {
  const ids = new Set(
    SPOKEN_MODULES
      .filter((module) => (module.level === 'S2' && module.number >= 3) || module.level === 'S3' || module.level === 'S4')
      .map((module) => module.id),
  );
  const modules = loadSpokenFiles().map(({ mod }) => mod).filter((mod) => ids.has(mod.id));
  assert.equal(modules.length, 16);
  for (const mod of modules) {
    assert.equal(mod.status, 'PUBLISHED', `${mod.id} should be published`);
    assert.ok(mod.dialogue.length >= 12, `${mod.id} should have a full dialogue`);
    assert.ok(mod.expressions.length >= 10, `${mod.id} should teach useful expressions`);
    assert.ok(mod.vocabulary.length >= 8, `${mod.id} should have a vocabulary list`);
    assert.ok(mod.pronunciation.length >= 4, `${mod.id} should include pronunciation guidance`);
    assert.ok(mod.mistakes.length >= 5, `${mod.id} should address common mistakes`);
    assert.ok(Object.keys(mod.roleplay.nodes).length >= 6, `${mod.id} should include a complete role-play`);
    assert.ok(mod.practice.length >= 6, `${mod.id} should include written practice`);
  }
});

test('every phrase has its own "when to use" note, and a lesson without written notes is refused', () => {
  for (const { mod } of loadSpokenFiles()) {
    const notes = mod.expressions.map((e) => e.use_bn);
    assert.equal(new Set(notes).size, notes.length, `${mod.id}: the same note on two phrases`);
  }
  const { createBookModule } = require('../db/english/spoken/bookModule');
  assert.throws(() => createBookModule({ id: 'S2-04' }), /expressions .* missing/);
});

test('every lesson has at least 30 minutes of practice, a second conversation, patterns, questions and a talk', () => {
  const mods = loadSpokenFiles().map((x) => x.mod);
  assert.equal(mods.length, 23);
  for (const mod of mods) {
    assert.ok(mod.minutes >= MIN_MINUTES, `${mod.id}: ${mod.minutes}`);
    assert.equal(mod.minutes, lessonMinutes(mod), mod.id);
    assert.ok(mod.dialogue2.lines.length && mod.patterns.length && mod.questions.length && mod.talk.sample, mod.id);
    assert.equal(new Set(mod.practice.map((p) => p.id)).size, mod.practice.length, `${mod.id}: practice ids`);
  }
});

test('spoken validator: catches broken modules', () => {
  const clone = () => JSON.parse(JSON.stringify(S101));
  const errs = (mod) => validateSpokenModule(mod, path.join(REAL, 'S1-01-greetings.js'));
  assert.deepEqual(errs(clone()), []);

  const a = clone();
  a.dialogue[0].bn = 'Good morning';
  a.expressions[0].en = 'সুপ্রভাত';
  assert.ok(errs(a).some((e) => /dialogue\[0\]\.bn: must be written in Bengali/.test(e)));
  assert.ok(errs(a).some((e) => /expressions\[0\]\.en: English text contains Bengali/.test(e)));

  const b = clone();
  b.roleplay.nodes.r2.options[0].next = 'nowhere';
  assert.ok(errs(b).some((e) => /next "nowhere" is not a node/.test(e)));
  assert.ok(errs(b).some((e) => /cannot be reached from start/.test(e)));

  const c = clone();
  c.roleplay.nodes.r1.options.forEach((o) => { o.ok = false; o.why_bn = 'ভুল'; });
  assert.ok(errs(c).some((e) => /r1: needs a right option/.test(e)));

  const d = clone();
  d.practice[1].id = 'S1-01-t09';
  d.mistakes[0].right = d.mistakes[0].wrong;
  d.status = 'PUBLISHED';
  delete d.review;
  d.speak = d.speak.slice(0, 2);
  const de = errs(d);
  assert.ok(de.some((e) => /practice\[1\]: id must be S1-01-t02/.test(e)));
  assert.ok(de.some((e) => /wrong and right are the same/.test(e)));
  assert.ok(de.some((e) => /PUBLISHED needs review/.test(e)));
  assert.ok(de.some((e) => /speak needs at least 6/.test(e)));

  assert.deepEqual(validateSpokenModule({ id: 'S9-01' }), ['S9-01: id is not in the spoken outline']);
  assert.ok(errs({ ...clone(), id: 'S1-02' }).some((e) => /file must be named S1-02-introducing-yourself\.js/.test(e)));
});

test('spoken API: list, one module without the text-mode answers, drafts hidden, nothing locked', async () => {
  const { status, body, cache } = await api('GET', '/spoken');
  assert.equal(status, 200);
  assert.match(cache, /public/);
  assert.equal(body.data.levels.length, 4);
  assert.deepEqual(body.data.totals, { modules: 23, available: 1 });
  const s1 = body.data.levels[0].modules;
  assert.equal(s1[0].available, true);
  assert.equal(s1[1].available, false, 'a draft is hidden from students');

  const mod = (await api('GET', '/spoken/S1-01')).body.data;
  assert.equal(mod.title.en, 'Greetings and goodbyes');
  assert.equal(mod.dialogue.length, S101.dialogue.length);
  assert.equal(mod.roleplay.start, 'r1');
  assert.deepEqual(mod.practice[0], { id: 'S1-01-t01', prompt_bn: S101.practice[0].prompt_bn });
  assert.ok(!JSON.stringify(mod).includes('"accept"'), 'text-mode answers stay on the server');
  assert.ok(!('review' in mod));
  assert.equal(mod.previous, null);

  assert.equal((await api('GET', '/spoken/S1-02')).status, 404);
  assert.equal((await api('GET', '/spoken/S1-02?preview=1')).status, 404, 'preview needs an admin');
  assert.equal((await api('GET', '/spoken/X1-01')).status, 400);
});

test('spoken API: text-mode check accepts any listed answer, ignores case and punctuation, explains a miss', async () => {
  const ok = (await api('POST', '/spoken/check', { id: 'S1-01-t05', text: 'pleased to meet you' })).body.data;
  assert.equal(ok.correct, true);
  const miss = (await api('POST', '/spoken/check', { id: 'S1-01-t05', text: 'Nice meet you.' })).body.data;
  assert.equal(miss.correct, false);
  assert.equal(miss.nearest, 'Nice to meet you.');
  assert.ok(miss.diff.some((d) => d.op === 'missing' && d.word === 'to'));
  assert.ok(miss.accept.length >= 3);
  assert.equal((await api('POST', '/spoken/check', { id: 'S1-02-t01', text: 'My name is Rahul.' })).status, 404, 'draft module');
  assert.equal((await api('POST', '/spoken/check', { id: 'bad', text: 'x' })).status, 400);
});

test('spoken progress: sign-in needed; done kept with its first time; attempts and best match', async () => {
  assert.equal((await api('GET', '/spoken/progress', null, null)).status, 401);
  const u = 'sp_student';
  assert.deepEqual((await api('GET', '/spoken/progress', null, u)).body.data, { lessons: {} });
  await api('PUT', '/spoken/progress', { lessons: [{ id: 'S1-01', match: 60 }] }, u);
  const first = (await api('PUT', '/spoken/progress', { lessons: [{ id: 'S1-01', done: true, match: 90 }, { id: 'S4-99' }] }, u)).body.data;
  const l = first.lessons['S1-01'];
  assert.equal(l.done, true);
  assert.equal(l.attempts, 2);
  assert.equal(l.bestMatch, 90);
  const doneAt = l.doneAt;
  const again = (await api('PUT', '/spoken/progress', { lessons: [{ id: 'S1-01', done: true, match: 40 }] }, u)).body.data.lessons['S1-01'];
  assert.equal(again.doneAt, doneAt, 'first completion time kept');
  assert.equal(again.bestMatch, 90);
  assert.equal(again.attempts, 3);
  const undone = (await api('PUT', '/spoken/progress', { lessons: [{ id: 'S1-01', done: false }] }, u)).body.data.lessons['S1-01'];
  assert.equal(undone.done, false);
  assert.ok(!('doneAt' in undone));
  assert.equal((await api('PUT', '/spoken/progress', { lessons: [{ id: 'S1-01', match: 101 }] }, u)).status, 400);
});
