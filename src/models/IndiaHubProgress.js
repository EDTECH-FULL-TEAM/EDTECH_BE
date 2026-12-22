'use strict';

const { Schema, model } = require('mongoose');

/**
 * A signed-in student's state in the India Knowledge Hub (db/india): one document per student.
 *
 * entities: { "states:west_bengal": { studied_at: Date | null, bookmarked: Boolean, viewed_at: Date | null } }
 * flashcards: student-specific spaced-repetition state for visual cards.
 * last:     the entity they opened last ("Continue learning").
 *
 * Guests keep the same shape in the browser (frontend lib/indiaProgress.js).
 */
const IndiaHubProgressSchema = new Schema(
  {
    user_id: { type: String, required: true },
    entities: { type: Schema.Types.Mixed, default: {} },
    flashcards: { type: Schema.Types.Mixed, default: {} },
    last: {
      section: { type: String, default: null },
      entity: { type: String, default: null },
      at: { type: Date, default: null },
    },
  },
  { collection: 'india_hub_progress', minimize: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

IndiaHubProgressSchema.index({ user_id: 1 }, { name: 'uniq_india_hub_progress_user', unique: true });

module.exports = model('IndiaHubProgress', IndiaHubProgressSchema);
