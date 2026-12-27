'use strict';

/** Reads a student's answers and writing for "how ready am I and why am I stuck" (rules: readiness.logic.js). */

const mongoose = require('mongoose');
const { EnglishAttempt, EnglishConceptState, EnglishSubmission, User } = require('../../models');
const { skillOf } = require('../../../db/english/skills');
const content = require('./content');
const writing = require('./writing.service');
const { PASSAGES } = require('../../../db/english/reading');
const { findItem } = require('./games.logic');
const { isWritten, rightText } = require('./grading');
const { lessonFor } = require('./mistake.service');
const { buildReadiness, buildDiagnosis, examOf, EXAMS } = require('./readiness.logic');

const MAX_ATTEMPTS = 2000;
const IN_TEXT_DAYS = 60;

/** Every English word used in the course: a typed word that is not here may be a spelling slip. */
let words = null;
function knownWords() {
  if (words) return words;
  words = new Set();
  const add = (v) => {
    if (typeof v === 'string') for (const w of v.toLowerCase().match(/[a-z']+/g) || []) words.add(w);
    else if (Array.isArray(v)) v.forEach(add);
  };
  for (const { item } of content.load().items.values()) {
    // Not the wrong segment and not sentences to correct: they hold the misspelt words themselves.
    if (item.type !== 'error' && item.type !== 'correct') add([item.prompt?.en, item.concept === 'spelling' ? null : item.options]);
    add([item.accept, item.answer, item.fix].filter((x) => typeof x !== 'number'));
  }
  return words;
}

const isVocabulary = (concept) => /^L5/.test(content.conceptCard(concept)?.chapter || '');

async function answersOf(userId) {
  const docs = await EnglishAttempt.find({ user_id: userId }, { items: 1, submitted_at: 1 }).sort({ submitted_at: -1 }).limit(MAX_ATTEMPTS).lean();
  return docs.reverse().flatMap((d) => d.items.filter((it) => !it.unsure).map((it) => {
    const item = findItem(it.id)?.item;
    return {
      at: d.submitted_at,
      item: it.id,
      concept: it.concept,
      skill: skillOf(it.concept),
      type: it.type,
      // The Detective game asks an "error" question as "repair": the stored type says how it was answered.
      written: item ? isWritten({ ...item, type: it.type }) : !['mcq', 'error', 'order'].includes(it.type),
      ok: it.ok,
      given: it.skipped ? null : it.given,
      right: item ? rightText(it.type === 'order' && !item.answer ? { ...item, type: 'translate' } : item) : null,
      prompt: item?.prompt || null,
      vocab: isVocabulary(it.concept),
    };
  }));
}

async function readsOf(userId) {
  const docs = await EnglishAttempt.find({ user_id: userId, kind: 'reading' }, { passage: 1, score: 1, ms: 1, submitted_at: 1 }).sort({ submitted_at: 1 }).lean();
  return docs.flatMap((d) => {
    const p = PASSAGES.find((x) => x.id === d.passage);
    return p ? [{ at: d.submitted_at, id: p.id, title: p.title, right: d.score.correct, total: d.score.total, ms: d.ms, minutes: p.minutes }] : [];
  });
}

/** Works handed in on the writing path or in a practice paper, and how often each skill went wrong in the student's own text. */
async function worksOf(userId, now) {
  const docs = await EnglishSubmission.find({ user_id: userId }, { mode: 1, task_id: 1, words: 1, check: 1, error_count: 1, seen_model: 1, writing_ms: 1, created_at: 1, 'analysis.errors.concept': 1 })
    .sort({ created_at: 1 }).lean();
  const inText = new Map();
  const since = now - IN_TEXT_DAYS * 86400000;
  for (const d of docs) {
    if (d.created_at < since) continue;
    for (const skill of new Set((d.analysis?.errors || []).map((e) => e.concept).filter(Boolean).map(skillOf))) inText.set(skill, (inText.get(skill) || 0) + 1);
  }
  const works = docs.filter((d) => d.mode === 'task' && d.task_id && d.check).flatMap((d) => {
    const t = writing.taskById(d.task_id);
    if (!t) return [];
    return [{ at: d.created_at, task: t.id, title: t.title, kind: t.kind, stage: t.stage || null, paper: t.paper || null, done: d.check.done, total: d.check.total, checks: d.check.checks || null, errors: d.error_count, words: d.words, ms: d.writing_ms, minutes: t.minutes || null, seenModel: d.seen_model }];
  });
  return { works, inText };
}

async function readiness(userId, { exam = null, preview = false, now = Date.now() } = {}) {
  const [answers, { works, inText }, docs, user, reads] = await Promise.all([
    answersOf(userId),
    worksOf(userId, now),
    EnglishConceptState.find({ user_id: userId }, { item_history: 0, recent: 0 }).lean(),
    mongoose.isValidObjectId(userId) ? User.findById(userId).select('target_exam').lean() : null,
    readsOf(userId),
  ]);
  const mine = examOf(user?.target_exam);
  const states = new Map(docs.map((d) => [d.concept, d]));
  const { topics, waiting } = buildDiagnosis({ answers, states, inText, known: knownWords(), now: new Date(now) });
  return {
    ...buildReadiness({ answers, works, reads, exam: exam || mine || 'police' }),
    exams: Object.entries(EXAMS).map(([id, e]) => ({ id, title: e.title, mine: id === mine })),
    diagnosis: {
      waiting,
      topics: topics.map(({ skill, concept, ...t }) => ({ ...t, concept: content.conceptCard(concept) || { id: skill, title: null }, lesson: lessonFor(concept, null, preview) })),
    },
  };
}

module.exports = { readiness };
