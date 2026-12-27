'use strict';

/**
 * Timed reading (db/english/reading.js). A passage goes out with its questions as a signed test (quiz.service), so
 * marking, memory and the mistake notebook are the ones every quiz uses. The clock is the server's: from the moment the
 * passage was handed out to the moment the answers arrive.
 */

const AppError = require('../../utils/AppError');
const { EnglishAttempt } = require('../../models');
const { PASSAGES } = require('../../../db/english/reading');
const { toPublic, arrange } = require('./grading');
const quiz = require('./quiz.service');

const byId = new Map(PASSAGES.map((p) => [p.id, p]));
const wordsIn = (p) => p.text.join(' ').split(/\s+/).length;
const card = (p) => ({ id: p.id, level: p.level, title: p.title, minutes: p.minutes, words: wordsIn(p), questions: p.items.length });

/** Every passage, with a signed-in student's first and latest result. */
async function listReading(userId) {
  const docs = userId ? await EnglishAttempt.find({ user_id: userId, kind: 'reading' }, { passage: 1, score: 1, ms: 1 }).sort({ submitted_at: 1 }).lean() : [];
  const result = (d) => d && { correct: d.score.correct, total: d.score.total, ms: d.ms };
  return {
    passages: PASSAGES.map((p) => {
      const mine = docs.filter((d) => d.passage === p.id);
      return { ...card(p), tries: mine.length, first: result(mine[0]) || null, latest: result(mine.at(-1)) || null };
    }),
  };
}

function startReading(id, { now = Date.now(), rng = Math.random } = {}) {
  const p = byId.get(id);
  if (!p) throw AppError.notFound('READING_NOT_FOUND', 'This passage was not found');
  const seed = quiz.newSeed();
  return {
    kind: 'reading',
    ...card(p),
    text: p.text,
    mode: 'test',
    quizToken: quiz.signReading(p.id, p.items.map((it) => it.id), seed, now),
    items: p.items.map((it) => {
      const pub = toPublic(arrange(it, seed), { rng });
      return { ...pub, prompt: { en: pub.prompt.en } }; // the passage's name is only for the mistake notebook
    }),
  };
}

module.exports = { listReading, startReading };
