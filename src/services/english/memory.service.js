'use strict';

/**
 * Reads and writes the memory engine's states (revision.logic.js), one per student × skill (db/english/skills.js).
 * Everything that changes what a student remembers comes through here: quizzes (attempt.service), writing
 * (write.service, paragraph.service) and finished lessons (progress.service).
 */

const { EnglishConceptState } = require('../../models');
const { skillOf, NEEDS } = require('../../../db/english/skills');
const { applyResults, scheduleLesson } = require('./revision.logic');
const content = require('./content');

const STATE_FIELDS = [
  'stage', 'step_day', 'due_at', 'seen', 'correct', 'wrong', 'skipped', 'streak', 'recent', 'item_history', 'last_seen_at',
  'last_wrong_at', 'last_concept', 'shaky', 'mastery', 'level', 'right_days', 'written_days', 'gap', 'day',
];

const upsert = (userId, concept, state) => ({
  updateOne: { filter: { user_id: userId, concept }, update: { $set: Object.fromEntries(STATE_FIELDS.map((k) => [k, state[k]])) }, upsert: true },
});

/** The student's states for these concepts: Map concept → state (concepts of one skill share the same state). */
async function statesFor(userId, concepts) {
  const docs = await EnglishConceptState.find({ user_id: userId, concept: { $in: [...new Set(concepts.map(skillOf))] } }).lean();
  const bySkill = new Map(docs.map((d) => [d.concept, d]));
  return new Map(concepts.filter((c) => bySkill.has(skillOf(c))).map((c) => [c, bySkill.get(skillOf(c))]));
}

/**
 * States before and after these results (computed, not yet written). `results`: [{ concept, correct, skipped, unsure?,
 * itemId, written }]. `before` / `after` can be read by concept; `skills` is what writeConceptStates saves.
 */
async function conceptStates(userId, all, at) {
  const results = all.filter((r) => !r.unsure);
  const concepts = [...new Set(results.map((r) => r.concept))];
  const before = await statesFor(userId, concepts);
  const start = new Map(concepts.filter((c) => before.has(c)).map((c) => [skillOf(c), before.get(c)]));
  const skills = applyResults(start, results, at, skillOf);
  return { skills, before, after: new Map(concepts.map((c) => [c, skills.get(skillOf(c))])) };
}

async function writeConceptStates(userId, { skills }) {
  const ops = [...skills].map(([concept, state]) => upsert(userId, concept, state));
  if (ops.length) await EnglishConceptState.bulkWrite(ops, { ordered: false });
}

async function recordResults(userId, results, at) {
  await writeConceptStates(userId, await conceptStates(userId, results, at));
}

const skillsOfPart = (partId) => (content.partWithItems(partId)?.part.concepts || []).map(skillOf);

/** Finishing a lesson starts the review schedule of its skills, with or without a quiz. `lessons`: [{ partId, at }]. */
async function scheduleLessons(userId, lessons) {
  const states = new Map();
  for (const { partId, at } of [...lessons].sort((a, b) => new Date(a.at) - new Date(b.at))) {
    for (const skill of skillsOfPart(partId)) states.set(skill, scheduleLesson(states.get(skill), skill, at));
  }
  const ops = [...states].map(([concept, state]) => ({
    updateOne: { filter: { user_id: userId, concept }, update: { $setOnInsert: Object.fromEntries(STATE_FIELDS.map((k) => [k, state[k]])) }, upsert: true },
  }));
  if (ops.length) await EnglishConceptState.bulkWrite(ops, { ordered: false });
}

/** A lesson marked not done: forget schedules with no answers yet, unless another finished lesson teaches the skill. */
async function unscheduleLessons(userId, partIds, stillDone) {
  const keep = new Set(stillDone.flatMap(skillsOfPart));
  const drop = [...new Set(partIds.flatMap(skillsOfPart))].filter((s) => !keep.has(s));
  if (drop.length) await EnglishConceptState.deleteMany({ user_id: userId, concept: { $in: drop }, seen: 0 });
}

/** The skills a chapter builds on (NEEDS), chapter ids expanded to the concepts they teach. */
function needsOf(chapterId) {
  const all = [...content.load().concepts.values()];
  return new Set((NEEDS[chapterId] || []).flatMap((id) => (/^L\d-\d\d$/.test(id) ? all.filter((k) => k.chapter === id).map((k) => k.id) : [id])).map(skillOf));
}

module.exports = { statesFor, conceptStates, writeConceptStates, recordResults, scheduleLessons, unscheduleLessons, needsOf, skillOf, STATE_FIELDS };
