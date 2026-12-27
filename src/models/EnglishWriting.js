'use strict';

const { Schema, model } = require('mongoose');

/**
 * One student's state for one writing task or practice paragraph (improvement plan B3-05): the unfinished draft
 * (so it survives closing the browser or changing device), how often the task was handed in, and the last result.
 * The handed-in texts themselves are in english_submissions.
 *
 * draft:    { answers, help, ms, at }
 * last:     { at, done, total, good, words, help } ; best: the highest share (0–100) of points or sentences done
 * progress: sentence-by-sentence paragraph practice, the shape of the browser copy (frontend lib/englishParagraphs.js)
 */
const EnglishWritingSchema = new Schema(
  {
    user_id: { type: String, required: true },
    task_id: { type: String, required: true },
    draft: { type: Schema.Types.Mixed, default: null },
    seen_model: { type: Boolean, default: false },
    attempts: { type: Number, default: 0 },
    best: { type: Number, default: null },
    last: { type: Schema.Types.Mixed, default: null },
    progress: { type: Schema.Types.Mixed, default: null },
  },
  { collection: 'english_writing', versionKey: false, minimize: false, timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } },
);

EnglishWritingSchema.index({ user_id: 1, task_id: 1 }, { name: 'uniq_english_writing_user_task', unique: true });

module.exports = model('EnglishWriting', EnglishWritingSchema);
