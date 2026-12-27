'use strict';

/**
 * English Book content (db/english): loads the table of contents, the concept map and the chapter files, checks
 * them with db/english/validate.js, and builds what students see (roadmap §3, §7.2).
 *
 * - An invalid chapter file is reported in `errors` (and logged once) and left out; it never hides the others.
 * - A chapter reaches students when it is PUBLISHED. DRAFT and REVIEWED chapters are shown only in preview
 *   (config.english.showDrafts, or an admin's ?preview=1).
 * - Nothing here ever returns an item's answer: parts carry only an item count. Quizzes come from the quiz service.
 * - Every chapter of the table of contents is listed, written or not ("coming soon"), and none is ever locked.
 * - In development (or with ENGLISH_WATCH=true) a saved, added or removed chapter file, or a change to concepts.js,
 *   is picked up on the next request (no server restart: `npm run dev` restarts only for src/). Elsewhere content
 *   is loaded once.
 */

const fs = require('node:fs');
const path = require('node:path');
const config = require('../../config');
const { LEVELS, CHAPTERS } = require('../../../db/english/course');
const CONCEPTS_FILE = require.resolve('../../../db/english/concepts');
const { CHAPTERS_DIR, CHAPTER_FILE, loadChapterFiles } = require('../../../db/english');
const { validateCourse, validateConcepts, validateChapter } = require('../../../db/english/validate');
const { skillOf } = require('../../../db/english/skills');
const { deriveItems } = require('./derive.logic');

// ENGLISH_CHAPTERS_DIR lets tests point at a fixture folder.
const DIR = process.env.ENGLISH_CHAPTERS_DIR || CHAPTERS_DIR;

// Names of the existing English exam topics (db/seed/catalog.js), for the "exam practice on this topic" links.
const TOPIC_NAMES = new Map();
for (const cat of require('../../../db/seed/catalog')) {
  for (const s of cat.subjects) if (s.code === 'english') for (const t of s.topics) if (!TOPIC_NAMES.has(t.code)) TOPIC_NAMES.set(t.code, { en: t.name.en, bn: t.name.bn });
}

let cache = null;
const WATCH = config.env === 'development' || process.env.ENGLISH_WATCH === 'true';
const RECHECK_MS = 1000;

/** Names, sizes and save times of the chapter files: changes when any file is saved, added or removed. */
function signature(dir) {
  try {
    const k = fs.statSync(CONCEPTS_FILE);
    return `concepts:${k.size}:${k.mtimeMs}|` + fs
      .readdirSync(dir)
      .filter((f) => CHAPTER_FILE.test(f))
      .sort()
      .map((f) => {
        const st = fs.statSync(path.join(dir, f));
        return `${f}:${st.size}:${st.mtimeMs}`;
      })
      .join('|');
  } catch {
    return '';
  }
}

function load({ dir = DIR, fresh = false, watch = WATCH } = {}) {
  if (cache && !fresh && cache.dir === dir) {
    if (!watch || Date.now() - cache.checkedAt < RECHECK_MS) return cache;
    cache.checkedAt = Date.now();
    if (signature(dir) === cache.signature) return cache;
  }
  const sig = signature(dir);
  // require() keeps old copies of chapter files; drop them so an edited file is read again.
  for (const key of Object.keys(require.cache)) if (path.dirname(key) === path.resolve(dir)) delete require.cache[key];
  delete require.cache[CONCEPTS_FILE];
  const { CONCEPTS } = require(CONCEPTS_FILE);
  const errors = [...validateCourse(), ...validateConcepts(CONCEPTS)];
  const files = new Map();
  for (const { file, chapter } of loadChapterFiles(dir)) {
    const errs = validateChapter(chapter, file, CONCEPTS);
    if (!errs.length && files.has(chapter.id)) errs.push(`${chapter.id}: two files for one chapter`);
    if (errs.length) {
      errors.push(...errs.map((e) => `${path.basename(file)}: ${e}`));
      continue;
    }
    // Each lesson's written questions, then the ones made from its own sentences.
    files.set(chapter.id, { ...chapter, parts: chapter.parts.map((p) => ({ ...p, items: [...p.items, ...deriveItems(p, { skillOf })] })) });
  }
  const concepts = new Map(CONCEPTS.map((k) => [k.id, k]));
  const parts = new Map(); // part id → { part, chapter }
  const conceptParts = new Map(); // concept id → [part id] (every written part, published or not)
  const items = new Map(); // item id → { item, part, chapter }
  for (const chapter of files.values()) {
    for (const part of chapter.parts) {
      parts.set(part.id, { part, chapter });
      for (const item of part.items) items.set(item.id, { item, part, chapter });
      for (const k of part.concepts) conceptParts.set(k, [...(conceptParts.get(k) || []), part.id]);
    }
  }
  if (errors.length) console.warn(`[english] ${errors.length} content error(s); invalid chapters are hidden:\n  ${errors.slice(0, 20).join('\n  ')}`);
  cache = { dir, files, concepts, parts, items, conceptParts, errors, signature: sig, checkedAt: Date.now() };
  return cache;
}

const isPublished = (chapter) => chapter?.status === 'PUBLISHED';
const visible = (chapter, preview) => Boolean(chapter) && (isPublished(chapter) || preview);
const tocOf = (id) => CHAPTERS.find((c) => c.id === id) || null;
const levelOf = (id) => Number(id[1]);

/** The chapter's public summary card (used in the course list, prerequisites and prev/next links). */
function chapterCard(toc, { files }, preview) {
  const chapter = files.get(toc.id);
  const available = visible(chapter, preview);
  return {
    id: toc.id,
    level: levelOf(toc.id),
    number: Number(toc.id.slice(3)),
    title: toc.title,
    exam: Boolean(toc.exam),
    available,
    draft: available && !isPublished(chapter),
    minutes: available ? chapter.parts.reduce((s, p) => s + p.minutes, 0) : null,
    partCount: available ? chapter.parts.length : 0,
  };
}

/** Table of contents: every level and chapter, with each written chapter's part titles. */
function getCourse({ preview = false } = {}) {
  const c = load();
  const levels = LEVELS.map((l) => ({
    level: l.level,
    title: l.title,
    summary: l.summary,
    chapters: CHAPTERS.filter((ch) => levelOf(ch.id) === l.level).map((toc) => {
      const card = chapterCard(toc, c, preview);
      const chapter = c.files.get(toc.id);
      return { ...card, parts: card.available ? chapter.parts.map((p) => ({ id: p.id, title: p.title, minutes: p.minutes })) : [] };
    }),
  }));
  const all = levels.flatMap((l) => l.chapters);
  return {
    levels,
    totals: { chapters: all.length, available: all.filter((ch) => ch.available).length, parts: all.reduce((s, ch) => s + ch.partCount, 0) },
  };
}

/** Ordered list of the part ids students can open (TOC order), for previous / next across chapters. */
function readingOrder(preview) {
  const c = load();
  return CHAPTERS.flatMap((toc) => (visible(c.files.get(toc.id), preview) ? c.files.get(toc.id).parts.map((p) => p.id) : []));
}

/** One chapter's overview. A chapter that is not written (or not visible) is returned with available: false. */
function getChapter(id, { preview = false } = {}) {
  const toc = tocOf(id);
  if (!toc) return null;
  const c = load();
  const chapter = c.files.get(id);
  const card = chapterCard(toc, c, preview);
  const idx = CHAPTERS.indexOf(toc);
  const neighbour = (t) => (t ? chapterCard(t, c, preview) : null);
  return {
    ...card,
    summary: card.available ? chapter.summary : null,
    examTopics: toc.examTopics.map((code) => ({ code, title: TOPIC_NAMES.get(code) || { en: code, bn: code } })),
    prerequisites: card.available ? (chapter.prerequisites || []).map((p) => neighbour(tocOf(p))) : [],
    parts: card.available ? chapter.parts.map((p) => ({ id: p.id, title: p.title, minutes: p.minutes, concepts: p.concepts.map((k) => conceptCard(k)), itemCount: p.items.length })) : [],
    previous: neighbour(CHAPTERS[idx - 1]),
    next: neighbour(CHAPTERS[idx + 1]),
  };
}

function conceptCard(id) {
  const k = load().concepts.get(id);
  return k ? { id: k.id, title: k.title, chapter: k.chapter } : { id, title: null, chapter: null };
}

/** A part as students read it: all teaching content, no item answers (only how many practice items it has). */
function getPart(id, { preview = false } = {}) {
  const c = load();
  const hit = c.parts.get(id);
  if (!hit || !visible(hit.chapter, preview)) return null;
  const { part, chapter } = hit;
  const order = readingOrder(preview);
  const i = order.indexOf(id);
  const link = (pid) => {
    if (!pid) return null;
    const h = c.parts.get(pid);
    return { id: pid, chapter: h.chapter.id, title: h.part.title, chapterTitle: tocOf(h.chapter.id).title };
  };
  return {
    id: part.id,
    number: chapter.parts.indexOf(part) + 1,
    of: chapter.parts.length,
    chapter: { id: chapter.id, title: tocOf(chapter.id).title, level: chapter.level, draft: !isPublished(chapter) },
    title: part.title,
    minutes: part.minutes,
    concepts: part.concepts.map(conceptCard),
    learn: part.learn,
    why: part.why,
    concept: part.concept,
    explain: part.explain,
    rules: part.rules,
    examples: part.examples,
    translate: part.translate,
    rightWrong: part.rightWrong,
    mistakes: part.mistakes,
    realLife: part.realLife,
    revision: part.revision,
    itemCount: part.items.length,
    previous: link(order[i - 1]),
    next: link(order[i + 1]),
  };
}

/** True when a part id exists and students (in this mode) can open it. */
function partExists(id, { preview = false } = {}) {
  const hit = load().parts.get(id);
  return Boolean(hit) && visible(hit.chapter, preview);
}

/** Internal (answers included) — for the quiz and revision services only, never for a response as is. */
/** A practice item with its part and chapter (answers included: server use only). */
function itemWithContext(id) {
  return load().items.get(id) || null;
}

function partWithItems(id) {
  return load().parts.get(id) || null;
}

module.exports = { load, getCourse, getChapter, getPart, partExists, partWithItems, itemWithContext, conceptCard, readingOrder, isPublished, visible };
