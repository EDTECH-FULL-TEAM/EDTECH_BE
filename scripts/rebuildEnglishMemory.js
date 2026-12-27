'use strict';

/**
 * Works out English memory states again from saved history, for students whose states were saved before the
 * 1-3-7-15-30-60 day schedule (docs/ENGLISH_LEARNING_IMPROVEMENT_PLAN.md §4). Run once per database, after deploying.
 *
 *   npm run english:rebuild-memory                      what would change; writes nothing
 *   npm run english:rebuild-memory -- --write           backs up english_concept_states, then rebuilds
 *   npm run english:rebuild-memory -- --restore <file>  puts a backup back exactly as it was
 *
 * Reads finished lessons, quiz attempts, writing checks and paragraph mistakes; changes only english_concept_states.
 * Students already on the new schedule are skipped: right answers in paragraph practice are not saved one by one, so a
 * second rebuild would lose them.
 */

const fs = require('node:fs');
const path = require('node:path');
const mongoose = require('mongoose');
const { EJSON } = require('bson');
const { EnglishAttempt, EnglishConceptState, EnglishMistake, EnglishProgress, EnglishSubmission } = require('../src/models');
const { replay, memoryState } = require('../src/services/english/revision.logic');
const { skillOf, STATE_FIELDS } = require('../src/services/english/memory.service');
const { isWritten } = require('../src/services/english/grading');
const content = require('../src/services/english/content');

const BACKUPS = path.join(__dirname, '../storage/backups');

/** Everything one student did that changes memory, as revision.logic.replay events. */
async function eventsOf(userId) {
  const [progress, attempts, submissions, mistakes] = await Promise.all([
    EnglishProgress.findOne({ user_id: userId }).lean(),
    EnglishAttempt.find({ user_id: userId }).lean(),
    EnglishSubmission.find({ user_id: userId }).lean(),
    EnglishMistake.find({ user_id: userId, source: 'sentence' }).lean(),
  ]);
  const events = [];
  for (const [partId, p] of Object.entries(progress?.parts || {})) {
    if (p?.completedAt) for (const concept of content.partWithItems(partId)?.part.concepts || []) events.push({ lesson: true, concept, at: p.completedAt });
  }
  for (const a of attempts) {
    for (const it of a.items) {
      if (it.unsure) continue;
      const item = content.itemWithContext(it.id)?.item;
      const written = item ? isWritten(item) : ['translate', 'build', 'correct'].includes(it.type);
      events.push({ at: a.submitted_at, concept: it.concept, correct: it.ok, skipped: it.skipped, written, itemId: it.id });
    }
  }
  // One wrong answer per concept and check. A paragraph mistake has no submission of its own; only its last date is kept.
  const wrong = new Map();
  const add = (concept, at) => concept && wrong.set(`${concept} ${new Date(at).getTime()}`, { at, concept, correct: false, skipped: false, written: true, itemId: null });
  for (const s of submissions) for (const e of s.analysis?.errors || []) if (e.severity === 'error') add(e.concept, s.created_at);
  for (const m of mistakes) add(m.concept, m.last_at);
  return [...events, ...wrong.values()];
}

/** Students with a state from before the new schedule, or with finished lessons and no states at all. */
async function studentsToRebuild() {
  const [old, any, readers] = await Promise.all([
    EnglishConceptState.distinct('user_id', { step_day: null }),
    EnglishConceptState.distinct('user_id'),
    EnglishProgress.distinct('user_id'),
  ]);
  return [...new Set([...old, ...readers.filter((u) => !any.includes(u))])];
}

async function rebuild({ write = false, now = new Date(), backupDir = BACKUPS } = {}) {
  const plans = [];
  for (const userId of await studentsToRebuild()) {
    const states = replay(await eventsOf(userId), skillOf);
    if (states.size) plans.push({ userId, states });
  }
  const counts = {};
  for (const { states } of plans) for (const s of states.values()) counts[memoryState(s, now)] = (counts[memoryState(s, now)] || 0) + 1;
  const report = { students: plans.length, counts, backup: null };
  if (!write || !plans.length) return report;

  fs.mkdirSync(backupDir, { recursive: true });
  const file = path.join(backupDir, `english-memory-${now.toISOString().replace(/[:.]/g, '-')}.json`);
  const before = await EnglishConceptState.collection.find({ user_id: { $in: plans.map((p) => p.userId) } }).toArray();
  fs.writeFileSync(file, EJSON.stringify({ users: plans.map((p) => p.userId), states: before }), { flag: 'wx' });
  report.backup = file;
  for (const { userId, states } of plans) {
    await EnglishConceptState.bulkWrite([...states].map(([concept, state]) => ({
      updateOne: { filter: { user_id: userId, concept }, update: { $set: Object.fromEntries(STATE_FIELDS.map((k) => [k, state[k]])) }, upsert: true },
    })), { ordered: false });
    // What is left with no step_day was folded into another concept's skill.
    await EnglishConceptState.deleteMany({ user_id: userId, step_day: null });
  }
  return report;
}

async function restore(file) {
  const { users, states } = EJSON.parse(fs.readFileSync(file, 'utf8'));
  await EnglishConceptState.collection.deleteMany({ user_id: { $in: users } });
  if (states.length) await EnglishConceptState.collection.insertMany(states);
  return { students: users.length, states: states.length };
}

async function main() {
  const args = process.argv.slice(2);
  const config = require('../src/config');
  await mongoose.connect(config.mongoUri);
  try {
    const at = args.indexOf('--restore');
    if (at >= 0) return console.log('restored', await restore(args[at + 1]));
    const write = args.includes('--write');
    console.log(write ? 'rebuilt' : 'dry run (add --write to save)', await rebuild({ write }));
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
}

module.exports = { rebuild, restore, eventsOf };
