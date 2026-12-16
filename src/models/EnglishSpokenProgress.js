'use strict';

const { Schema, model } = require('mongoose');

/**
 * A signed-in student's Spoken English progress (roadmap §7.1): one document per student.
 * lessons: { "S1-01": { done: Boolean, doneAt: Date | null, attempts: Number, bestMatch: Number (0–100), lastAt: Date } }
 * attempts / bestMatch count speak-and-check tries (word match with the target, not a pronunciation score).
 */
const EnglishSpokenProgressSchema = new Schema(
  {
    user_id: { type: String, required: true },
    lessons: { type: Schema.Types.Mixed, default: {} },
  },
  { collection: 'english_spoken_progress', minimize: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishSpokenProgressSchema.index({ user_id: 1 }, { name: 'uniq_english_spoken_progress_user', unique: true });

module.exports = model('EnglishSpokenProgress', EnglishSpokenProgressSchema);
