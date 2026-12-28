'use strict';

const { Schema, model } = require('mongoose');

/**
 * One submitted English Book quiz by a signed-in student (roadmap §7.1). Kinds: part (Mock A); recall (3 questions after a lesson); chapter (a chapter test); revision (Mock B),
 * game (a learning game); reading (a timed passage); daily and diagnostic come later. Only submitted quizzes are stored. `token_hash` (sha256 of the quiz token) makes a
 * second submit of the same quiz return the first result instead of counting twice.
 */
const ItemSchema = new Schema(
  {
    id: { type: String, required: true },
    concept: { type: String, required: true },
    type: { type: String, required: true },
    ok: { type: Boolean, default: false },
    skipped: { type: Boolean, default: false },
    unsure: { type: Boolean, default: false }, // typed answer that may be right: not counted (grading.js)
    given: { type: String, default: null }, // what the student answered, as text (null when skipped)
    tags: { type: [String], default: undefined }, // Parts of Speech Detective: "right>chosen" for every word asked, e.g. "adv>adj"
  },
  { _id: false },
);

const EnglishAttemptSchema = new Schema(
  {
    user_id: { type: String, required: true },
    kind: { type: String, enum: ['part', 'recall', 'chapter', 'revision', 'daily', 'diagnostic', 'game', 'reading'], required: true },
    game: { type: String, default: undefined }, // which game (db/english/games), for kind 'game'
    passage: { type: String, default: undefined }, // for kind 'reading' (db/english/reading.js)
    ms: { type: Number, default: undefined }, // how long it took, by the server's clock
    mode: { type: String, enum: ['practice', 'test'], required: true },
    part: { type: String, default: null },
    chapter: { type: String, default: null },
    items: { type: [ItemSchema], default: [] },
    score: {
      total: { type: Number, default: 0 },
      correct: { type: Number, default: 0 },
      wrong: { type: Number, default: 0 },
      skipped: { type: Number, default: 0 },
      unsure: { type: Number, default: 0 },
      percent: { type: Number, default: 0 },
    },
    summary: { type: Schema.Types.Mixed, default: null }, // services/english/summary.logic.js, as shown after submit
    token_hash: { type: String, required: true },
    submitted_at: { type: Date, required: true },
  },
  { collection: 'english_attempts', timestamps: { createdAt: 'created_at', updatedAt: false } },
);

EnglishAttemptSchema.index({ user_id: 1, token_hash: 1 }, { name: 'uniq_english_attempt_token', unique: true });
EnglishAttemptSchema.index({ user_id: 1, submitted_at: -1 }, { name: 'english_attempt_user_time' });
EnglishAttemptSchema.index({ user_id: 1, part: 1, submitted_at: -1 }, { name: 'english_attempt_user_part' });

module.exports = model('EnglishAttempt', EnglishAttemptSchema);
