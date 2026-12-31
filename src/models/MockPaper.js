'use strict';

const { Schema, model } = require('mongoose');

const MOCK_PAPER_WARNINGS = Object.freeze(['option_count', 'duplicate_stem', 'figure_reference', 'answer_out_of_range']);
const MOCK_PAPER_LANGUAGES = Object.freeze(['en', 'bn', 'both']);
const MOCK_PAPER_STATUSES = Object.freeze(['DRAFT', 'PUBLISHED']);
// Who may see an imported paper. personal: copied from a third party (coaching PDF, website)
// for the owner's private study only; hide these before the site is ever made public.
// official: a government exam paper. own: written for this site.
const MOCK_PAPER_LICENCES = Object.freeze(['personal', 'official', 'own']);
const MOCK_PAPER_DIFFICULTIES = Object.freeze(['easy', 'moderate', 'hard']);

/**
 * One question embedded in a MockPaper. Questions are never Question
 * documents: no code, pattern, subtopic, duplicate keys or provenance
 * fields exist here, and no bank validation ever runs on them.
 */
const MockPaperQuestionSchema = new Schema(
  {
    n: { type: Number, required: true },
    stem_en: { type: String, default: null },
    stem_bn: { type: String, default: null },
    options: {
      type: [String],
      required: true,
      validate: {
        validator(v) {
          return Array.isArray(v) && v.length >= 2 && v.length <= 5 && v.every((s) => typeof s === 'string' && s.trim().length > 0);
        },
        message: 'options must be 2-5 non-empty strings',
      },
    },
    // The options in Bengali, same order; only when the paper prints them in English alone.
    options_bn: { type: [String], default: undefined },
    // Picture of a figure question: a path under the site's own /papers folder.
    figure: { type: String, default: null, match: /^\/papers\/[a-z0-9/_-]+\.png$/ },
    correct_index: { type: Number, default: null, min: 0 },
    explanation_en: { type: String, default: null },
    explanation_bn: { type: String, default: null },
    warnings: { type: [String], enum: MOCK_PAPER_WARNINGS, default: [] },
    // Section of the printed paper (e.g. "English", "GS"), when the source has sections.
    section: { type: String, default: null },
    // The source gives no answer (or one that cannot be trusted): never guessed. The question
    // stays in the paper but carries no marks until someone fixes it.
    needs_review: { type: Boolean, default: false },
    review_note: { type: String, default: null },
  },
  { _id: false },
);

const SourceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    url: { type: String, default: null },
    file_url: { type: String, default: null },
    published_at: { type: Date, default: null },
    licence: { type: String, enum: MOCK_PAPER_LICENCES, required: true },
    // The same paper seen elsewhere: kept for reference, never imported again.
    also_at: { type: [{ name: String, url: String, _id: false }], default: [] },
    note: { type: String, default: null },
  },
  { _id: false },
);

const UnparsedBlockSchema = new Schema(
  {
    text: { type: String, required: true },
  },
  { _id: false },
);

const MockPaperSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    source_label: { type: String, required: true, trim: true, maxlength: 200 },
    subject: { type: String, default: null },
    language: { type: String, enum: MOCK_PAPER_LANGUAGES, required: true },
    status: { type: String, enum: MOCK_PAPER_STATUSES, default: 'DRAFT' },
    created_by: { type: String, required: true },
    questions: { type: [MockPaperQuestionSchema], default: [] },
    unparsed: { type: [UnparsedBlockSchema], default: [] },
    // ---- Imported papers (scripts/importMockPaper.js). All optional: a pasted paper keeps
    // the old behaviour (1 minute a question, +1 / 0, shuffled order).
    import_key: { type: String, default: null },
    exam: { type: String, default: null },
    // A real exam paper: the day it was held and its session or shift ("Shift 1").
    held_on: { type: Date, default: null },
    sitting: { type: String, default: null, maxlength: 60 },
    source: { type: SourceSchema, default: null },
    // Shown to students above the Start button, e.g. how this year's pattern differs.
    notice: { type: new Schema({ en: String, bn: String }, { _id: false }), default: null },
    time_limit_min: { type: Number, default: null, min: 1 },
    marking: {
      type: new Schema({ positive: { type: Number, default: 1 }, negative: { type: Number, default: 0, min: 0 } }, { _id: false }),
      default: () => ({ positive: 1, negative: 0 }),
    },
    difficulty: { type: String, enum: [...MOCK_PAPER_DIFFICULTIES, null], default: null },
    topics: { type: [String], default: [] },
    shuffle: { type: Boolean, default: true },
    // Hash of the paper's questions in order: the same paper is never stored twice.
    fingerprint: { type: String, default: null },
  },
  {
    collection: 'mock_papers',
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  },
);

// Every stored question carries at least one non-empty stem.
MockPaperSchema.path('questions').validate(function (questions) {
  return (questions || []).every((q) => (q.stem_en && q.stem_en.trim()) || (q.stem_bn && q.stem_bn.trim()));
}, 'each question needs a non-empty stem_en and/or stem_bn');

MockPaperSchema.index({ status: 1, created_at: -1 }, { name: 'status_recent' });
MockPaperSchema.index({ created_by: 1, created_at: -1 }, { name: 'creator_recent' });
MockPaperSchema.index({ import_key: 1 }, { name: 'import_key_unique', unique: true, partialFilterExpression: { import_key: { $type: 'string' } } });
MockPaperSchema.index({ fingerprint: 1 }, { name: 'fingerprint_unique', unique: true, partialFilterExpression: { fingerprint: { $type: 'string' } } });

const MockPaper = model('MockPaper', MockPaperSchema);
MockPaper.MOCK_PAPER_WARNINGS = MOCK_PAPER_WARNINGS;
MockPaper.MOCK_PAPER_LANGUAGES = MOCK_PAPER_LANGUAGES;
MockPaper.MOCK_PAPER_STATUSES = MOCK_PAPER_STATUSES;
MockPaper.MOCK_PAPER_LICENCES = MOCK_PAPER_LICENCES;
MockPaper.MOCK_PAPER_DIFFICULTIES = MOCK_PAPER_DIFFICULTIES;

module.exports = MockPaper;
