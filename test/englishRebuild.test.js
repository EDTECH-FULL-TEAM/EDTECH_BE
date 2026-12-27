'use strict';

/** scripts/rebuildEnglishMemory.js: memory worked out again from saved attempts, with a backup that restores exactly. */

const { fixtureChapter, writeFixtureDir } = require('./englishFixture');

process.env.ENGLISH_CHAPTERS_DIR = writeFixtureDir([fixtureChapter({ id: 'L0-05', status: 'PUBLISHED', parts: 2 })]);

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { EnglishAttempt, EnglishConceptState, EnglishMistake, EnglishProgress } = require('../src/models');
const { rebuild, restore } = require('../scripts/rebuildEnglishMemory');

const DAY = 86400000;
const NOW = new Date('2026-12-20T06:00:00Z');
const ago = (d) => new Date(NOW.getTime() - d * DAY);
let mongod;

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('english_rebuild'));
});
test.after(async () => {
  await mongoose.disconnect();
  await mongod?.stop();
});

const raw = () => EnglishConceptState.collection.find().sort({ user_id: 1, concept: 1 }).toArray();
const attempt = (user_id, day, ok) => ({
  user_id, kind: 'part', mode: 'practice', part: 'L0-05-p01', chapter: 'L0-05', token_hash: `${user_id}-${day}`, submitted_at: ago(day),
  items: [{ id: 'L0-05-p01-q05', concept: 'svo.order', type: 'translate', ok }],
});

test('dry run writes nothing; --write backs up and rebuilds; restore puts everything back', async () => {
  const progress = { user_id: 'old', parts: { 'L0-05-p01': { completedAt: ago(12), bookmarked: true, lastSeenAt: null } } };
  await EnglishProgress.create(progress);
  await EnglishAttempt.create([attempt('old', 11, true), attempt('old', 10, true), attempt('old', 7, true), attempt('old', 0, true)]);
  await EnglishMistake.create({ user_id: 'old', source: 'sentence', concept: 'pattern.sv', type: 'write', text_wrong: 'He go', text_right: 'He goes', last_at: ago(2) });
  // Saved by the old engine: no step_day. pattern.word_order now belongs to the skill svo.order.
  await EnglishConceptState.collection.insertMany([
    { user_id: 'old', concept: 'svo.order', stage: 6, seen: 4, due_at: ago(-60), mastery: 1, level: 3 },
    { user_id: 'old', concept: 'pattern.word_order', stage: 1, seen: 1, due_at: ago(0) },
    { user_id: 'new', concept: 'svo.order', stage: 1, seen: 2, step_day: 20000, due_at: ago(-3) },
  ]);
  const before = await raw();

  const dry = await rebuild({ now: NOW });
  assert.deepEqual({ students: dry.students, counts: dry.counts, backup: dry.backup }, { students: 1, counts: { strong: 1, weak: 1 }, backup: null });
  assert.deepEqual(await raw(), before);

  const backupDir = fs.mkdtempSync(path.join(os.tmpdir(), 'english-memory-'));
  const done = await rebuild({ write: true, now: NOW, backupDir });
  const after = await EnglishConceptState.find({ user_id: 'old' }).sort({ concept: 1 }).lean();
  assert.deepEqual(after.map((s) => s.concept), ['pattern.sv', 'svo.order']);
  assert.equal(after[1].right_days, 4);
  assert.equal(after[1].gap, 7);
  assert.equal((await EnglishConceptState.findOne({ user_id: 'new' }).lean()).step_day, 20000, 'already on the new schedule');
  assert.deepEqual((await EnglishProgress.findOne({ user_id: 'old' }).lean()).parts, progress.parts, 'lesson progress unchanged');
  assert.equal((await rebuild({ now: NOW })).students, 0, 'nothing left to rebuild');

  await restore(done.backup);
  assert.deepEqual(await raw(), before);
});
