'use strict';

/**
 * Sentence Builder analysis (roadmap §10.2): one entry point, `analyze({ mode, text, task })`, whatever answers it.
 * - provider "gemini": prompt.js → gemini.js → JSON.parse → schema.normalize; one retry when the answer is not valid
 *   JSON for the schema; cached 30 days by sha256(prompt version, model, mode, task, text) in EnglishAiCache.
 * - provider "rules" (no key), or any AI failure: the offline rules checker, labelled source "rules" with a reason.
 * - provider "fake": fake.js (tests, local runs without a key).
 * - option `reserve()`: called once before the model is called; a returned reason (e.g. USER_QUOTA) gives the rules answer.
 * Returns { source: 'ai' | 'rules', model, cached, reason, analysis }.
 */

const crypto = require('node:crypto');
const mongoose = require('mongoose');
const config = require('../../../config');
const { EnglishAiCache } = require('../../../models');
const { MODES, MAX_CHARS, JSON_SCHEMA, normalize } = require('./schema');
const { analyzeRules } = require('./rules');
const { buildPrompt, PROMPT_VERSION } = require('./prompt');
const gemini = require('./gemini');
const { makeFakeGenerate } = require('./fake');

const ATTEMPTS = 2;
const clean = (s) => String(s ?? '').replace(/\r\n?/g, '\n').trim();

function cacheKey({ mode, text, task }, model) {
  const norm = (s) => clean(s); // exact text: error positions point into it
  return crypto.createHash('sha256').update(JSON.stringify([PROMPT_VERSION, model, mode, norm(task), norm(text)])).digest('hex');
}

const dbReady = () => mongoose.connection.readyState === 1;

async function readCache(key) {
  if (!dbReady()) return null;
  return EnglishAiCache.findOne({ key }, { result: 1, model: 1 }).lean();
}

async function writeCache(key, mode, model, result) {
  if (!dbReady()) return;
  try {
    await EnglishAiCache.updateOne({ key }, { $setOnInsert: { key, mode, model, result, created_at: new Date() } }, { upsert: true });
  } catch (e) {
    if (e?.code !== 11000) throw e;
  }
}

function rulesResult(text, reason) {
  return { source: 'rules', model: null, cached: false, reason, analysis: analyzeRules({ text }) };
}

function defaultGenerate(provider) {
  if (provider === 'fake') return makeFakeGenerate();
  return (prompt) => gemini.generate(prompt, {
    key: config.ai.geminiKey,
    model: config.ai.geminiModel,
    baseUrl: config.ai.geminiBaseUrl,
    timeoutMs: config.ai.timeoutMs,
  });
}

/**
 * Analyse one piece of student English. `mode`: sentence | translate | paragraph; `task`: the Bengali sentence
 * (translate) or the question (paragraph). Input is checked by the route; here it is trimmed and length-capped again.
 */
async function analyze({ mode, text, task = null }, { provider = config.ai.provider, generate = null, cache = true, model = config.ai.geminiModel, reserve = null } = {}) {
  if (!MODES.includes(mode)) throw new TypeError(`unknown mode ${mode}`);
  const body = clean(text).slice(0, MAX_CHARS[mode]);
  const taskText = task ? clean(task).slice(0, 1000) : null;
  if (provider === 'rules') return rulesResult(body, 'no_ai');

  const modelName = provider === 'fake' ? 'fake' : model;
  const key = cacheKey({ mode, text: body, task: taskText }, modelName);
  if (cache) {
    const hit = await readCache(key);
    if (hit) return { source: 'ai', model: hit.model, cached: true, reason: null, analysis: hit.result };
  }

  // Quota (quota.service): checked only when the model will really be called. A refusal reason → rules answer.
  const refused = reserve ? await reserve() : null;
  if (refused) return rulesResult(body, refused);

  const run = generate || defaultGenerate(provider);
  const prompt = { ...buildPrompt({ mode, text: body, task: taskText }), schema: JSON_SCHEMA };
  let lastReason = 'AI_BAD_RESPONSE';
  for (let i = 0; i < ATTEMPTS; i += 1) {
    let answer;
    try {
      answer = await run(prompt);
    } catch (e) {
      return rulesResult(body, e?.code || 'AI_UNAVAILABLE');
    }
    try {
      const analysis = normalize(JSON.parse(answer.text), body);
      if (cache) await writeCache(key, mode, answer.model, analysis);
      return { source: 'ai', model: answer.model, cached: false, reason: null, analysis };
    } catch {
      lastReason = 'AI_BAD_RESPONSE'; // not JSON, or not the schema: ask once more
    }
  }
  return rulesResult(body, lastReason);
}

module.exports = { analyze, cacheKey };
