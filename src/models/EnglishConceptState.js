'use strict';

const { Schema, model } = require('mongoose');

/**
 * Spaced-revision state of one concept for one student (roadmap §8; rules in services/english/revision.logic.js).
 * Every English Book answer, and later Sentence Builder / Spoken mistakes, update it through the concept id.
 */
const EnglishConceptStateSchema = new Schema(
  {
    user_id: { type: String, required: true },
    concept: { type: String, required: true },
    stage: { type: Number, default: 0 },
    due_at: { type: Date, default: null },
    seen: { type: Number, default: 0 },
    correct: { type: Number, default: 0 },
    wrong: { type: Number, default: 0 },
    skipped: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    recent: { type: [Number], default: [] }, // last 10: 1 right, 0 wrong / skipped
    item_history: { type: [{ _id: false, item: String, at: Date, ok: Boolean }], default: [] }, // last 50
    last_seen_at: { type: Date, default: null },
    last_wrong_at: { type: Date, default: null },
    shaky: { type: Boolean, default: false },
    mastery: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
  },
  { collection: 'english_concept_states', timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishConceptStateSchema.index({ user_id: 1, concept: 1 }, { name: 'uniq_english_concept_state', unique: true });
EnglishConceptStateSchema.index({ user_id: 1, due_at: 1 }, { name: 'english_concept_due' });

module.exports = model('EnglishConceptState', EnglishConceptStateSchema);
