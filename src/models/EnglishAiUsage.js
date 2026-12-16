'use strict';

const { Schema, model } = require('mongoose');

/**
 * Daily AI calls (roadmap §7.1, P4-05): one row per student per IST day, and a global row (user_id "*") for the
 * project's free-tier cap. Only calls that reach the model count (cache hits and the rules checker are free).
 * Rows expire after 3 days.
 */
const EnglishAiUsageSchema = new Schema(
  {
    user_id: { type: String, required: true },
    day: { type: String, required: true }, // YYYY-MM-DD in IST
    calls: { type: Number, default: 0 },
    created_at: { type: Date, default: Date.now },
  },
  { collection: 'english_ai_usage', versionKey: false },
);

EnglishAiUsageSchema.index({ user_id: 1, day: 1 }, { name: 'uniq_english_ai_usage_day', unique: true });
EnglishAiUsageSchema.index({ created_at: 1 }, { name: 'english_ai_usage_ttl', expireAfterSeconds: 3 * 24 * 3600 });

module.exports = model('EnglishAiUsage', EnglishAiUsageSchema);
