'use strict';

/**
 * Spoken English (roadmap §4 Section C, Phase 5): the module list, one module for reading and practice, the
 * text-mode check, and a signed-in student's progress. Content: db/english/spoken (format and validator in
 * db/english/spoken.js). Like the English Book: PUBLISHED modules for everyone, drafts only in preview, nothing
 * locked; text-mode answers stay on the server until checked; in development edited files are picked up.
 */

const fs = require('node:fs');
const path = require('node:path');
const config = require('../../config');
const { SPOKEN_LEVELS, SPOKEN_MODULES, DIR: SPOKEN_DIR, validateSpokenModule, loadSpokenFiles } = require('../../../db/english/spoken');
const { EnglishSpokenProgress } = require('../../models');
const { gradeItem } = require('./grading');

const DIR = process.env.ENGLISH_SPOKEN_DIR || SPOKEN_DIR;
const WATCH = config.env === 'development';
const RECHECK_MS = 1000;
const FILE = /^S[1-4]-\d{2}-[a-z0-9-]+\.js$/;
let cache = null;

function signature(dir) {
  try {
    const extra = path.join(dir, 'extra');
    const files = fs.readdirSync(dir).filter((f) => FILE.test(f)).map((f) => path.join(dir, f));
    if (fs.existsSync(extra)) files.push(...fs.readdirSync(extra).filter((f) => f.endsWith('.js')).map((f) => path.join(extra, f)));
    return files.sort().map((f) => {
      const st = fs.statSync(f);
      return `${f}:${st.size}:${st.mtimeMs}`;
    }).join('|');
  } catch {
    return '';
  }
}

function load({ dir = DIR, fresh = false } = {}) {
  if (cache && !fresh && cache.dir === dir) {
    if (!WATCH || Date.now() - cache.checkedAt < RECHECK_MS) return cache;
    cache.checkedAt = Date.now();
    if (signature(dir) === cache.signature) return cache;
  }
  const sig = signature(dir);
  for (const key of Object.keys(require.cache)) if ([path.resolve(dir), path.resolve(dir, 'extra')].includes(path.dirname(key))) delete require.cache[key];
  const errors = [];
  const modules = new Map();
  const practice = new Map(); // practice id → { item, mod }
  for (const { file, mod } of loadSpokenFiles(dir)) {
    const errs = validateSpokenModule(mod, file);
    if (!errs.length && modules.has(mod.id)) errs.push(`${mod.id}: two files`);
    if (errs.length) {
      errors.push(...errs.map((e) => `${path.basename(file)}: ${e}`));
      continue;
    }
    modules.set(mod.id, mod);
    for (const p of mod.practice) practice.set(p.id, { item: p, mod });
  }
  if (errors.length) console.warn(`[english] ${errors.length} spoken content error(s); invalid modules are hidden:\n  ${errors.slice(0, 20).join('\n  ')}`);
  cache = { dir, modules, practice, errors, signature: sig, checkedAt: Date.now() };
  return cache;
}

const visible = (mod, preview) => Boolean(mod) && (mod.status === 'PUBLISHED' || preview);

function card(toc, mod, preview) {
  const available = visible(mod, preview);
  return {
    id: toc.id,
    level: toc.level,
    number: toc.number,
    title: toc.title,
    available,
    draft: available && mod.status !== 'PUBLISHED',
    minutes: available ? mod.minutes : null,
  };
}

/** All 23 modules by level; written and visible ones are available, the rest "coming soon". */
function getSpokenCourse({ preview = false } = {}) {
  const { modules } = load();
  const levels = SPOKEN_LEVELS.map((l) => ({
    ...l,
    modules: SPOKEN_MODULES.filter((x) => x.level === l.id).map((toc) => card(toc, modules.get(toc.id), preview)),
  }));
  const all = levels.flatMap((l) => l.modules);
  return { levels, totals: { modules: all.length, available: all.filter((x) => x.available).length } };
}

/** One module as students see it: everything except the text-mode answers; previous / next available module. */
function getSpokenModule(id, { preview = false } = {}) {
  const { modules } = load();
  const mod = modules.get(id);
  if (!visible(mod, preview)) return null;
  const order = SPOKEN_MODULES.filter((t) => visible(modules.get(t.id), preview));
  const i = order.findIndex((t) => t.id === id);
  const near = (t) => (t ? { id: t.id, title: t.title } : null);
  const { practice, review, ...rest } = mod;
  return {
    ...rest,
    draft: mod.status !== 'PUBLISHED',
    practice: practice.map((p) => ({ id: p.id, prompt_bn: p.prompt_bn })),
    previous: near(order[i - 1]),
    next: near(order[i + 1]),
  };
}

/** Text mode: is this what one would say? Same matching as the quiz's written answers (grading.js). */
function checkSpokenPractice({ id, text }, { preview = false } = {}) {
  const hit = load().practice.get(id);
  if (!hit || !visible(hit.mod, preview)) return null;
  const r = gradeItem({ id, type: 'translate', concept: null, accept: hit.item.accept, explain: { bn: '' } }, { text });
  return { id, correct: r.correct, skipped: r.skipped, answer: hit.item.accept[0], accept: hit.item.accept, ...(r.feedback && { nearest: r.feedback.nearest, diff: r.feedback.diff }) };
}

const MODULE_IDS = new Set(SPOKEN_MODULES.map((x) => x.id));

async function getSpokenProgress(userId) {
  const doc = await EnglishSpokenProgress.findOne({ user_id: userId }, { lessons: 1 }).lean();
  return { lessons: doc?.lessons || {} };
}

/**
 * Merge updates: `done` marks a module done (first time kept) or not done; `match` (0–100, a speak-and-check word
 * match) counts an attempt and keeps the best. Unknown module ids are ignored.
 */
async function saveSpokenProgress(userId, { lessons = [] } = {}, { now = new Date() } = {}) {
  const set = {};
  const min = {};
  const max = {};
  const inc = {};
  const unset = {};
  for (const l of lessons) {
    if (!MODULE_IDS.has(l.id)) continue;
    const k = `lessons.${l.id}`;
    set[`${k}.lastAt`] = now;
    if (l.done === true) {
      set[`${k}.done`] = true;
      min[`${k}.doneAt`] = now;
    } else if (l.done === false) {
      set[`${k}.done`] = false;
      unset[`${k}.doneAt`] = '';
    }
    if (Number.isFinite(l.match)) {
      inc[`${k}.attempts`] = (inc[`${k}.attempts`] || 0) + 1;
      max[`${k}.bestMatch`] = Math.max(max[`${k}.bestMatch`] ?? 0, Math.round(l.match));
    }
  }
  if (Object.keys(set).length) {
    const update = { $set: set };
    if (Object.keys(min).length) update.$min = min;
    if (Object.keys(max).length) update.$max = max;
    if (Object.keys(inc).length) update.$inc = inc;
    if (Object.keys(unset).length) update.$unset = unset;
    await EnglishSpokenProgress.updateOne({ user_id: userId }, update, { upsert: true });
  }
  return getSpokenProgress(userId);
}

module.exports = { load, getSpokenCourse, getSpokenModule, checkSpokenPractice, getSpokenProgress, saveSpokenProgress };
