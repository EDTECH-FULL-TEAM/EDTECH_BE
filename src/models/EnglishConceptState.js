'use strict';

const { Schema, model } = require('mongoose');

const DaySchema = new Schema({ d: Number, right: Number, wrong: Number, written: Boolean }, { _id: false });

/**
 * What one student remembers of one skill (rules in services/english/revision.logic.js; written by memory.service.js).
 * `concept` is the skill's id: concepts that are one skill share one document (db/english/skills.js).
 */
const EnglishConceptStateSchema = new Schema(
  {
    user_id: { type: String, required: true },
    concept: { type: String, required: true },
    stage: { type: Number, default: 0 }, // index of the current gap in GAPS
    step_day: { type: Number, default: null }, // Indian day the current gap started; null = saved before this field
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
    last_concept: { type: String, default: null },
    shaky: { type: Boolean, default: false },
    mastery: { type: Number, default: 0 },
    level: { type: Number, default: 1 }, // difficulty of the next questions, not memory
    right_days: { type: Number, default: 0 },
    written_days: { type: Number, default: 0 },
    gap: { type: Number, default: 0 }, // longest review gap passed since the last wrong answer, days
    day: { type: DaySchema, default: null }, // last practice day
  },
  { collection: 'english_concept_states', timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishConceptStateSchema.index({ user_id: 1, concept: 1 }, { name: 'uniq_english_concept_state', unique: true });
EnglishConceptStateSchema.index({ user_id: 1, due_at: 1 }, { name: 'english_concept_due' });

module.exports = model('EnglishConceptState', EnglishConceptStateSchema);
