'use strict';

const { Schema, model } = require('mongoose');

/**
 * A signed-in student's reading state in the English Book (db/english): one document per student.
 *
 * parts: { "L2-02-p03": { completedAt: Date | null, bookmarked: Boolean, lastSeenAt: Date | null } }
 * last:  the part they opened last ("Continue learning").
 *
 * Guests keep the same shape in the browser and send it once at login (PUT /english/progress merges it).
 * Quiz results, concept mastery and mistakes are kept elsewhere (Phase 3), not here.
 */
const EnglishProgressSchema = new Schema(
  {
    user_id: { type: String, required: true },
    parts: { type: Schema.Types.Mixed, default: {} },
    last: {
      part: { type: String, default: null },
      at: { type: Date, default: null },
    },
  },
  { collection: 'english_progress', minimize: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishProgressSchema.index({ user_id: 1 }, { name: 'uniq_english_progress_user', unique: true });

module.exports = model('EnglishProgress', EnglishProgressSchema);
