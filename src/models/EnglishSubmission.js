'use strict';

const { Schema, model } = require('mongoose');

/** Sentence Builder history (roadmap §7.1): what the student wrote and the analysis they were shown. */
const EnglishSubmissionSchema = new Schema(
  {
    user_id: { type: String, required: true },
    mode: { type: String, enum: ['sentence', 'translate', 'paragraph', 'task'], required: true },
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
    // Writing-path tasks only (mode "task"): the task, how much help was open, the checklist, time spent writing.
    task_id: { type: String, default: null },
    stage: { type: Number, default: null },
    help: { type: Number, default: null },
    check: { type: Schema.Types.Mixed, default: null },
    good: { type: Boolean, default: null },
    seen_model: { type: Boolean, default: false },
    writing_ms: { type: Number, default: null },
    previous: { type: String, default: null }, // the student's earlier submission of the same task
    created_at: { type: Date, default: Date.now },
  },
  { collection: 'english_submissions', versionKey: false },
);

EnglishSubmissionSchema.index({ user_id: 1, created_at: -1 }, { name: 'english_submission_user_time' });
EnglishSubmissionSchema.index({ user_id: 1, task_id: 1, created_at: -1 }, { name: 'english_submission_user_task', partialFilterExpression: { task_id: { $type: 'string' } } });

module.exports = model('EnglishSubmission', EnglishSubmissionSchema);
