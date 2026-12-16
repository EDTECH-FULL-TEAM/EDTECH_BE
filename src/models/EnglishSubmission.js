'use strict';

const { Schema, model } = require('mongoose');

/** Sentence Builder history (roadmap §7.1): what the student wrote and the analysis they were shown. */
const EnglishSubmissionSchema = new Schema(
  {
    user_id: { type: String, required: true },
    mode: { type: String, enum: ['sentence', 'translate', 'paragraph'], required: true },
    task: { type: String, default: null },
    text: { type: String, required: true },
    analysis: { type: Schema.Types.Mixed, required: true },
    source: { type: String, enum: ['ai', 'rules'], required: true },
    reason: { type: String, default: null },
    model: { type: String, default: null },
    concepts: { type: [String], default: [] },
    error_count: { type: Number, default: 0 },
    words: { type: Number, default: 0 },
    ms: { type: Number, default: 0 },
    created_at: { type: Date, default: Date.now },
  },
  { collection: 'english_submissions', versionKey: false },
);

EnglishSubmissionSchema.index({ user_id: 1, created_at: -1 }, { name: 'english_submission_user_time' });

module.exports = model('EnglishSubmission', EnglishSubmissionSchema);
