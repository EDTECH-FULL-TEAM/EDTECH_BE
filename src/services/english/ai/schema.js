'use strict';

/**
 * Sentence Builder analysis (roadmap §10.3). One shape for every provider: the AI model fills it through a JSON
 * schema (`responseJsonSchema`), the offline rules checker builds it directly. `normalize()` makes a validated result
 * safe to show: error positions are checked against the student's text, unknown concepts become null, the verdict
 * agrees with the errors, and a correction that rewrites most of the sentence is flagged `uncertain`.
 */

const { z } = require('zod');
const { CONCEPTS } = require('../../../../db/english/concepts');

const CATEGORIES = ['grammar', 'tense', 'sva', 'article', 'preposition', 'vocabulary', 'spelling', 'punctuation', 'structure', 'clarity', 'naturalness'];
const MODES = ['sentence', 'translate', 'paragraph'];
const MAX_CHARS = { sentence: 1500, translate: 1500, paragraph: 3000 };
const CONCEPT_IDS = new Set(CONCEPTS.filter((k) => !k.retired).map((k) => k.id));

const str = (max) => z.string().max(max);
const errorSchema = z.object({
  start: z.number().int().min(0).nullable().optional(),
  end: z.number().int().min(0).nullable().optional(),
  wrong: str(400),
  right: str(400),
  category: z.enum(CATEGORIES),
  severity: z.enum(['error', 'style']),
  concept: z.string().max(80).nullable().optional(),
  rule_bn: str(600).default(''),
  explain_bn: str(1200).default(''),
  avoid_bn: str(600).default(''),
});

const analysisSchema = z.object({
  original: str(4000),
  corrected: str(5000),
  verdict: z.enum(['correct', 'minor', 'errors']),
  errors: z.array(errorSchema).max(25).default([]),
  steps_bn: z.array(str(600)).max(10).default([]),
  alternatives: z.array(z.object({ en: str(600), note_bn: str(600).default('') })).max(3).default([]),
  literal_note_bn: str(1200).nullable().optional(),
  practice: z.array(z.object({ prompt_bn: str(400), answer_en: str(400) })).max(5).default([]),
  encouragement_bn: str(600).default(''),
});

/** JSON schema sent to the model (a subset every Gemini structured-output model accepts). */
const JSON_SCHEMA = {
  type: 'object',
  properties: {
    original: { type: 'string' },
    corrected: { type: 'string' },
    verdict: { type: 'string', enum: ['correct', 'minor', 'errors'] },
    errors: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          wrong: { type: 'string' },
          right: { type: 'string' },
          category: { type: 'string', enum: CATEGORIES },
          severity: { type: 'string', enum: ['error', 'style'] },
          concept: { type: ['string', 'null'] },
          rule_bn: { type: 'string' },
          explain_bn: { type: 'string' },
          avoid_bn: { type: 'string' },
        },
        required: ['wrong', 'right', 'category', 'severity', 'rule_bn', 'explain_bn'],
      },
    },
    steps_bn: { type: 'array', items: { type: 'string' } },
    alternatives: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, note_bn: { type: 'string' } }, required: ['en'] } },
    literal_note_bn: { type: ['string', 'null'] },
    practice: { type: 'array', items: { type: 'object', properties: { prompt_bn: { type: 'string' }, answer_en: { type: 'string' } }, required: ['prompt_bn', 'answer_en'] } },
    encouragement_bn: { type: 'string' },
  },
  required: ['original', 'corrected', 'verdict', 'errors', 'steps_bn', 'encouragement_bn'],
};

const words = (s) => String(s).toLowerCase().match(/[a-z']+/g) || [];

/** Share of the original's words still in the correction (order-free); low = the model rewrote the sentence. */
function overlap(a, b) {
  const x = words(a);
  if (!x.length) return 1;
  const pool = new Map();
  for (const w of words(b)) pool.set(w, (pool.get(w) || 0) + 1);
  let hit = 0;
  for (const w of x) {
    if (pool.get(w)) {
      hit += 1;
      pool.set(w, pool.get(w) - 1);
    }
  }
  return hit / x.length;
}

/** Where `wrong` sits in `text`: the given range when it matches, else the first unused occurrence, else none. */
function locate(text, e, used) {
  if (Number.isInteger(e.start) && Number.isInteger(e.end) && e.end >= e.start && text.slice(e.start, e.end) === e.wrong) return [e.start, e.end];
  if (!e.wrong) return [null, null];
  let from = 0;
  for (;;) {
    const i = text.indexOf(e.wrong, from);
    if (i < 0) return [null, null];
    if (!used.has(i)) return [i, i + e.wrong.length];
    from = i + 1;
  }
}

/** A validated analysis made safe for the student's own text. */
function normalize(raw, text) {
  const a = analysisSchema.parse(raw);
  const used = new Set();
  const errors = a.errors
    .filter((e) => e.wrong.trim() !== e.right.trim() || e.wrong === '')
    .map((e) => {
      const [start, end] = locate(text, e, used);
      if (start !== null) used.add(start);
      return { ...e, start, end, concept: e.concept && CONCEPT_IDS.has(e.concept) ? e.concept : null };
    });
  const verdict = errors.some((e) => e.severity === 'error') ? 'errors' : errors.length ? 'minor' : a.verdict === 'errors' ? 'minor' : a.verdict;
  return { ...a, original: text, errors, verdict, uncertain: overlap(text, a.corrected) < 0.5 };
}

module.exports = { CATEGORIES, MODES, MAX_CHARS, CONCEPT_IDS, analysisSchema, JSON_SCHEMA, normalize, overlap };
