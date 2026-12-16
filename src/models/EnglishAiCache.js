'use strict';

const { Schema, model } = require('mongoose');

/**
 * Shared cache of Sentence Builder AI analyses (roadmap §10.2): key = sha256(mode + task + normalised text). Holds no
 * user data, so the same sentence from any student is answered once. Entries expire after 30 days (TTL index).
 */
const EnglishAiCacheSchema = new Schema(
  {
    key: { type: String, required: true },
    mode: { type: String, required: true },
    model: { type: String, default: null },
    result: { type: Schema.Types.Mixed, required: true },
    created_at: { type: Date, default: Date.now },
  },
  { collection: 'english_ai_cache', versionKey: false },
);

EnglishAiCacheSchema.index({ key: 1 }, { name: 'uniq_english_ai_cache_key', unique: true });
EnglishAiCacheSchema.index({ created_at: 1 }, { name: 'english_ai_cache_ttl', expireAfterSeconds: 30 * 24 * 3600 });

module.exports = model('EnglishAiCache', EnglishAiCacheSchema);
