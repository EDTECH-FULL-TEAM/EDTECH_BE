'use strict';

const { Schema, model } = require('mongoose');

/**
 * Mistake notebook entry (roadmap §7.1). Quiz mistakes: one per student × item; a later wrong answer to the same item
 * increments `count` and reopens it, a later right answer resolves it. Sentence Builder and Spoken mistakes (later
 * phases) have no item and are keyed by their own source.
 */
const EnglishMistakeSchema = new Schema(
  {
    user_id: { type: String, required: true },
    source: { type: String, enum: ['quiz', 'sentence', 'spoken'], required: true },
    concept: { type: String, required: true },
    item: { type: String, default: null },
    part: { type: String, default: null },
    type: { type: String, default: null },
    prompt: { type: Schema.Types.Mixed, default: null }, // { bn?, en? } snapshot, so the notebook reads well alone
    text_wrong: { type: String, default: null },
    text_right: { type: String, default: null },
    explain_bn: { type: String, default: '' },
    count: { type: Number, default: 1 },
    last_at: { type: Date, required: true },
    resolved_at: { type: Date, default: null },
    note: { type: String, default: '', maxlength: 500 }, // the student's own note (notebook page)
  },
  { collection: 'english_mistakes', timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishMistakeSchema.index(
  { user_id: 1, item: 1 },
  { name: 'uniq_english_mistake_item', unique: true, partialFilterExpression: { source: 'quiz' } },
);
EnglishMistakeSchema.index({ user_id: 1, resolved_at: 1, last_at: -1 }, { name: 'english_mistake_open' });

module.exports = model('EnglishMistake', EnglishMistakeSchema);
