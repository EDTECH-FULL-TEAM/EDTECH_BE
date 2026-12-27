'use strict';

/**
 * Checks the English Book content (roadmap §5–§6; authoring guide: ./README.md).
 *
 *   node db/english/validate.js                                   # course, concepts and every chapter file
 *   node db/english/validate.js db/english/chapters/L2-02-*.js    # also checks just these files
 *
 * Every function returns a list of error strings ("<where>: <what is wrong>"); an empty list means valid.
 */

const path = require('node:path');
const catalog = require('../seed/catalog');
const { LEVELS, CHAPTERS } = require('./course');
const { CONCEPTS } = require('./concepts');
const { SAME_SKILL, NEEDS } = require('./skills');
const { loadChapterFiles } = require('./index');
const { normalize, matches } = require('../../src/services/english/normalize');

const BENGALI = /[ঀ-৿]/;
const CHAPTER_ID = /^L([0-6])-(\d{2})$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CONCEPT_ID = /^[a-z0-9_]+(?:\.[a-z0-9_]+)+$/;
const STATUSES = ['DRAFT', 'REVIEWED', 'PUBLISHED'];
const ITEM_TYPES = ['mcq', 'fill', 'error', 'correct', 'translate', 'build', 'order'];
const BLANK = '___';

/** Minimums per part (roadmap §5). Exported so tests and the README quote the same numbers. */
const MIN = Object.freeze({
  bengaliWords: 150, // learn + why + concept + explain
  rules: 1,
  examples: 6,
  translate: 4,
  rightWrong: 3,
  mistakes: 2,
  revision: 3,
  items: 12,
  itemTypes: 3,
  explainWords: 8, // explain.bn in Levels 0-2 (beginners need the reason, not a label)
});

const englishTopics = new Set(catalog.flatMap((c) => c.subjects.filter((s) => s.code === 'english').flatMap((s) => s.topics.map((t) => t.code))));
const chapterById = new Map(CHAPTERS.map((ch) => [ch.id, ch]));

const isText = (s) => typeof s === 'string' && s.trim().length > 0;
const bengaliWords = (s) => (isText(s) ? s.split(/\s+/).filter((w) => BENGALI.test(w)).length : 0);

/** A { en, bn } title: both present, bn in Bengali script, en without it. */
function checkTitle(t, where, errors) {
  if (!t || typeof t !== 'object' || !isText(t.en) || !isText(t.bn)) return errors.push(`${where}: needs { en, bn }`);
  if (!BENGALI.test(t.bn)) errors.push(`${where}.bn: no Bengali script`);
  if (BENGALI.test(t.en)) errors.push(`${where}.en: contains Bengali script`);
}
function checkBn(s, where, errors) {
  if (!isText(s)) return errors.push(`${where}: missing`);
  if (!BENGALI.test(s)) errors.push(`${where}: must be written in Bengali`);
}
function checkEn(s, where, errors) {
  if (!isText(s)) return errors.push(`${where}: missing`);
  if (BENGALI.test(s)) errors.push(`${where}: English text contains Bengali script`);
}

// ---------------------------------------------------------------------------------------------- course + concepts

function validateCourse(levels = LEVELS, chapters = CHAPTERS) {
  const errors = [];
  if (levels.map((l) => l.level).join() !== '0,1,2,3,4,5,6') errors.push('course: levels must be 0-6 in order');
  levels.forEach((l) => {
    checkTitle(l.title, `course level ${l.level} title`, errors);
    checkTitle(l.summary, `course level ${l.level} summary`, errors);
  });
  const ids = new Set();
  const slugs = new Set();
  const next = new Map();
  for (const ch of chapters) {
    const at = `course ${ch.id}`;
    const m = CHAPTER_ID.exec(ch.id || '');
    if (!m) {
      errors.push(`${at}: id must look like L2-05`);
      continue;
    }
    if (ids.has(ch.id)) errors.push(`${at}: duplicate id`);
    ids.add(ch.id);
    const level = Number(m[1]);
    const want = (next.get(level) || 0) + 1;
    if (Number(m[2]) !== want) errors.push(`${at}: chapters of level ${level} must be numbered 01, 02, … in order (expected ${String(want).padStart(2, '0')})`);
    next.set(level, Number(m[2]));
    if (!SLUG.test(ch.slug || '')) errors.push(`${at}: slug must be lowercase-with-dashes`);
    if (slugs.has(ch.slug)) errors.push(`${at}: duplicate slug ${ch.slug}`);
    slugs.add(ch.slug);
    checkTitle(ch.title, `${at} title`, errors);
    for (const t of ch.examTopics || []) if (!englishTopics.has(t)) errors.push(`${at}: exam topic "${t}" is not an English topic in db/seed/catalog.js`);
  }
  for (const l of levels) if (!next.has(l.level)) errors.push(`course: level ${l.level} has no chapters`);
  return errors;
}

function validateConcepts(concepts = CONCEPTS, chapters = CHAPTERS) {
  const errors = [];
  const known = new Set(chapters.map((c) => c.id));
  const seen = new Set();
  for (const k of concepts) {
    const at = `concept ${k.id}`;
    if (!CONCEPT_ID.test(k.id || '')) errors.push(`${at}: id must be dotted lowercase, e.g. tense.since_for`);
    if (seen.has(k.id)) errors.push(`${at}: duplicate id`);
    seen.add(k.id);
    if (!known.has(k.chapter)) errors.push(`${at}: chapter ${k.chapter} is not in course.js`);
    checkTitle(k.title, `${at} title`, errors);
  }
  return errors;
}

/** db/english/skills.js: known ids, no concept in two groups, and a chapter builds only on earlier ones. */
function validateSkills({ groups = SAME_SKILL, needs = NEEDS, concepts = CONCEPTS, chapters = CHAPTERS } = {}) {
  const errors = [];
  const place = new Map(chapters.map((c, i) => [c.id, i]));
  const chapterOf = new Map(concepts.map((k) => [k.id, k.chapter]));
  const used = new Set();
  for (const group of groups) {
    if (group.length < 2) errors.push(`skills: group ${group.join(', ')} needs at least two concepts`);
    for (const id of group) {
      if (!chapterOf.has(id)) errors.push(`skills: "${id}" is not in concepts.js`);
      if (used.has(id)) errors.push(`skills: "${id}" is in two groups`);
      used.add(id);
    }
  }
  for (const [chapter, list] of Object.entries(needs)) {
    if (!place.has(chapter)) errors.push(`skills: NEEDS chapter ${chapter} is not in course.js`);
    for (const id of list) {
      const from = place.has(id) ? id : chapterOf.get(id);
      if (!from) errors.push(`skills: ${chapter} needs unknown "${id}"`);
      else if (place.get(from) >= place.get(chapter)) errors.push(`skills: ${chapter} needs "${id}", which is not taught earlier`);
    }
  }
  for (const c of chapters.slice(1)) if (!needs[c.id]?.length) errors.push(`skills: NEEDS has nothing for ${c.id}`);
  return errors;
}

// ---------------------------------------------------------------------------------------------- items

function checkItem(item, part, conceptIds, errors) {
  const at = `${item?.id || '(item without id)'}`;
  if (!item || typeof item !== 'object') return errors.push(`${part.id}: item is not an object`);
  if (!new RegExp(`^${part.id}-q\\d{2}$`).test(item.id || '')) errors.push(`${at}: id must be ${part.id}-q01, -q02, …`);
  if (!ITEM_TYPES.includes(item.type)) return errors.push(`${at}: type must be one of ${ITEM_TYPES.join(', ')}`);
  if (![1, 2, 3].includes(item.difficulty)) errors.push(`${at}: difficulty must be 1, 2 or 3`);
  if (!conceptIds.has(item.concept)) errors.push(`${at}: concept "${item.concept}" is not in concepts.js`);
  const p = item.prompt;
  if (!p || typeof p !== 'object' || (!isText(p.bn) && !isText(p.en))) errors.push(`${at}: prompt needs bn and/or en`);
  if (p && isText(p.bn) && !BENGALI.test(p.bn)) errors.push(`${at}: prompt.bn must be in Bengali`);
  checkBn(item.explain?.bn, `${at} explain.bn`, errors);
  if (/^L[0-2]-/.test(part.id) && isText(item.explain?.bn)) {
    const words = item.explain.bn.trim().split(/\s+/).length;
    if (words < MIN.explainWords) errors.push(`${at}: explain.bn has ${words} words; Levels 0-2 need at least ${MIN.explainWords} (why it is right, with an example)`);
    if (/—\s*(এই নিয়ম|এই নিয়ম|মনে রাখো)।?\s*$/.test(item.explain.bn)) errors.push(`${at}: explain.bn ends in a filler; say why instead`);
  }
  if (item.source !== undefined && item.source !== 'original') errors.push(`${at}: practice items are always source "original" (never PYQ)`);
  const opts = { keepPunctuation: Boolean(item.strictPunctuation) };
  const acceptList = (min = 1) => {
    if (!Array.isArray(item.accept) || item.accept.length < min || !item.accept.every(isText)) {
      errors.push(`${at}: accept needs at least ${min} answer(s)`);
      return [];
    }
    const norm = item.accept.map((a) => normalize(a, opts));
    if (new Set(norm).size !== norm.length) errors.push(`${at}: accept has answers that are the same after normalisation`);
    return item.accept;
  };

  switch (item.type) {
    case 'mcq': {
      const o = item.options;
      if (!Array.isArray(o) || o.length < 3 || o.length > 4 || !o.every(isText)) {
        errors.push(`${at}: mcq needs 3-4 options`);
        break;
      }
      if (new Set(o.map((x) => x.trim())) /* exact: 'i like tea.' vs 'I like tea.' can be the lesson */.size !== o.length) errors.push(`${at}: options must be distinct`);
      if (o.some((x) => /all of the above|none of (these|the above)/i.test(x))) errors.push(`${at}: "all/none of the above" is not allowed`);
      if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= o.length) errors.push(`${at}: answer must be the index of the correct option`);
      if (!Array.isArray(item.whyWrong) || item.whyWrong.length !== o.length) {
        errors.push(`${at}: whyWrong needs one entry per option (null for the correct one)`);
      } else {
        item.whyWrong.forEach((w, i) => {
          if (i === item.answer) {
            if (w !== null) errors.push(`${at}: whyWrong[${i}] is the correct option, use null`);
          } else checkBn(w, `${at} whyWrong[${i}]`, errors);
        });
      }
      break;
    }
    case 'fill': {
      const text = `${p?.en || ''} ${p?.bn || ''}`;
      if (!text.includes(BLANK)) errors.push(`${at}: fill prompt needs a blank written as ${BLANK}`);
      const acc = acceptList();
      if (item.options !== undefined) {
        if (!Array.isArray(item.options) || item.options.length < 2 || !item.options.every(isText)) errors.push(`${at}: options (if given) need at least 2`);
        else if (acc.length && !item.options.some((o) => matches(o, acc, opts))) errors.push(`${at}: the correct answer must be one of the options`);
      }
      break;
    }
    case 'error': {
      const s = item.segments;
      if (!Array.isArray(s) || s.length < 3 || !s.every(isText)) {
        errors.push(`${at}: error needs at least 3 sentence segments`);
        break;
      }
      if (!Number.isInteger(item.wrong) || item.wrong < 0 || item.wrong >= s.length) errors.push(`${at}: wrong must be the index of the wrong segment`);
      checkEn(item.fix, `${at} fix`, errors);
      // Exact text: a capital letter or a full stop can be the very mistake being taught.
      if (isText(item.fix) && s[item.wrong] && item.fix.trim() === s[item.wrong].trim()) errors.push(`${at}: fix is the same as the wrong segment`);
      break;
    }
    case 'correct': {
      checkEn(p?.en, `${at} prompt.en (the wrong sentence)`, errors);
      const acc = acceptList();
      acc.forEach((a, i) => checkEn(a, `${at} accept[${i}]`, errors));
      if (isText(p?.en) && acc.length && matches(p.en, acc, opts)) errors.push(`${at}: the wrong sentence already matches an accepted answer`);
      break;
    }
    case 'translate': {
      checkBn(p?.bn, `${at} prompt.bn (the Bengali sentence)`, errors);
      acceptList().forEach((a, i) => checkEn(a, `${at} accept[${i}]`, errors));
      break;
    }
    case 'build': {
      acceptList().forEach((a, i) => checkEn(a, `${at} accept[${i}]`, errors));
      if (item.words !== undefined && (!Array.isArray(item.words) || !item.words.every(isText))) errors.push(`${at}: words (if given) must be a list of words`);
      break;
    }
    case 'order': {
      if (!Array.isArray(item.answer) || item.answer.length < 3 || !item.answer.every(isText)) errors.push(`${at}: order needs answer = the words in the correct order (at least 3)`);
      for (const alt of item.alsoAccept || []) {
        if (!Array.isArray(alt) || [...alt].sort().join('|') !== [...(item.answer || [])].sort().join('|')) errors.push(`${at}: every alsoAccept order must use exactly the same words`);
      }
      break;
    }
    default:
      break;
  }
}

// ---------------------------------------------------------------------------------------------- parts + chapters

function checkPart(part, n, chapterId, conceptIds, errors) {
  const at = part?.id || `${chapterId} part ${n}`;
  const want = `${chapterId}-p${String(n).padStart(2, '0')}`;
  if (part?.id !== want) errors.push(`${at}: id must be ${want} (parts are numbered in order)`);
  checkTitle(part?.title, `${at} title`, errors);
  if (!Number.isInteger(part?.minutes) || part.minutes < 3 || part.minutes > 60) errors.push(`${at}: minutes must be a whole number from 3 to 60`);
  if (!Array.isArray(part?.concepts) || !part.concepts.length) errors.push(`${at}: concepts needs at least one concept id`);
  for (const k of part?.concepts || []) if (!conceptIds.has(k)) errors.push(`${at}: concept "${k}" is not in concepts.js`);

  for (const f of ['learn', 'why', 'concept', 'explain', 'realLife']) checkBn(part?.[f], `${at} ${f}`, errors);
  const words = ['learn', 'why', 'concept', 'explain'].reduce((sum, f) => sum + bengaliWords(part?.[f]), 0);
  if (words < MIN.bengaliWords) errors.push(`${at}: Bengali explanation (learn + why + concept + explain) has ${words} words, needs at least ${MIN.bengaliWords}`);

  const list = (name, min) => {
    const v = part?.[name];
    if (!Array.isArray(v) || v.length < min) {
      errors.push(`${at}: ${name} needs at least ${min}`);
      return [];
    }
    return v;
  };
  list('rules', MIN.rules).forEach((r, i) => {
    if (!isText(r?.formula)) errors.push(`${at} rules[${i}]: formula missing`);
    checkBn(r?.note, `${at} rules[${i}].note`, errors);
  });
  list('examples', MIN.examples).forEach((e, i) => {
    checkBn(e?.bn, `${at} examples[${i}].bn`, errors);
    checkEn(e?.en, `${at} examples[${i}].en`, errors);
    if (e?.breakdown !== undefined) {
      if (!Array.isArray(e.breakdown) || !e.breakdown.every((b) => Array.isArray(b) && b.length === 3 && b.every(isText))) errors.push(`${at} examples[${i}]: breakdown rows are [bengali, english, role]`);
    }
    if (e?.note !== undefined) checkBn(e.note, `${at} examples[${i}].note`, errors);
  });
  list('translate', MIN.translate).forEach((t, i) => {
    checkBn(t?.bn, `${at} translate[${i}].bn`, errors);
    checkEn(t?.en, `${at} translate[${i}].en`, errors);
    if (t?.literal !== undefined) checkEn(t.literal, `${at} translate[${i}].literal`, errors);
    if (t?.note !== undefined) checkBn(t.note, `${at} translate[${i}].note`, errors);
  });
  list('rightWrong', MIN.rightWrong).forEach((r, i) => {
    checkEn(r?.wrong, `${at} rightWrong[${i}].wrong`, errors);
    checkEn(r?.right, `${at} rightWrong[${i}].right`, errors);
    checkBn(r?.why, `${at} rightWrong[${i}].why`, errors);
    if (isText(r?.wrong) && isText(r?.right) && r.wrong.trim() === r.right.trim()) errors.push(`${at} rightWrong[${i}]: wrong and right are the same`);
  });
  list('mistakes', MIN.mistakes).forEach((m, i) => {
    checkBn(m?.title, `${at} mistakes[${i}].title`, errors);
    checkBn(m?.body, `${at} mistakes[${i}].body`, errors);
  });
  list('revision', MIN.revision).forEach((r, i) => checkBn(r, `${at} revision[${i}]`, errors));

  const items = list('items', MIN.items);
  const ids = new Set();
  for (const item of items) {
    if (ids.has(item?.id)) errors.push(`${item?.id}: duplicate item id`);
    ids.add(item?.id);
    checkItem(item, { id: want }, conceptIds, errors);
  }
  if (items.length) {
    const types = new Set(items.map((i) => i?.type));
    if (types.size < MIN.itemTypes) errors.push(`${at}: items must use at least ${MIN.itemTypes} different types (has ${[...types].join(', ')})`);
    for (const d of [1, 2, 3]) if (!items.some((i) => i?.difficulty === d)) errors.push(`${at}: items need difficulty ${d} too (beginner, intermediate and advanced)`);
  }
}

/** Key that identifies an item's question, to catch the same question written twice. Options count: "Which sentence is correct?" with other options is another question. */
const itemKey = (item) => `${item.type}:${normalize(item.prompt?.en || '')}|${(item.prompt?.bn || '').replace(/\s+/g, ' ').trim()}|${(item.segments || []).join(' ')}|${(Array.isArray(item.answer) ? item.answer : []).join(' ')}|${(item.options || []).join(' / ')}`;

function validateChapter(chapter, file = '', concepts = CONCEPTS) {
  const errors = [];
  if (!chapter || typeof chapter !== 'object') return [`${path.basename(file)}: does not export an object`];
  const at = chapter.id || path.basename(file);
  const toc = chapterById.get(chapter.id);
  if (!toc) return [`${at}: id is not in course.js`];
  if (file && path.basename(file) !== `${toc.id}-${toc.slug}.js`) errors.push(`${at}: file must be named ${toc.id}-${toc.slug}.js`);
  if (chapter.level !== Number(toc.id[1])) errors.push(`${at}: level must be ${toc.id[1]}`);
  if (!STATUSES.includes(chapter.status)) errors.push(`${at}: status must be ${STATUSES.join(' | ')}`);
  if (chapter.status !== 'DRAFT' && !(isText(chapter.review?.by) && isText(chapter.review?.at))) errors.push(`${at}: ${chapter.status} needs review.by and review.at`);
  checkBn(chapter.summary?.bn, `${at} summary.bn`, errors);
  checkEn(chapter.summary?.en, `${at} summary.en`, errors);
  for (const p of chapter.prerequisites || []) {
    if (!chapterById.has(p)) errors.push(`${at}: prerequisite ${p} is not in course.js`);
    if (p === chapter.id) errors.push(`${at}: a chapter cannot be its own prerequisite`);
  }
  const conceptIds = new Set(concepts.filter((k) => !k.retired).map((k) => k.id));
  if (!Array.isArray(chapter.parts) || !chapter.parts.length) errors.push(`${at}: needs at least one part`);
  (chapter.parts || []).forEach((part, i) => checkPart(part, i + 1, chapter.id, conceptIds, errors));
  const keys = new Map();
  for (const part of chapter.parts || []) {
    for (const item of part?.items || []) {
      if (!item?.type) continue;
      const key = itemKey(item);
      if (keys.has(key)) errors.push(`${item.id}: same question as ${keys.get(key)}`);
      else keys.set(key, item.id);
    }
  }
  return errors;
}

/** Everything: course, concepts, each chapter file, one file per chapter, no question repeated across chapters. */
function validateAll({ files = loadChapterFiles(), concepts = CONCEPTS, levels = LEVELS, chapters = CHAPTERS } = {}) {
  const errors = [...validateCourse(levels, chapters), ...validateConcepts(concepts, chapters)];
  const seenChapter = new Map();
  const keys = new Map();
  for (const { file, chapter } of files) {
    errors.push(...validateChapter(chapter, file, concepts));
    if (!chapter?.id) continue;
    if (seenChapter.has(chapter.id)) errors.push(`${chapter.id}: two files (${path.basename(seenChapter.get(chapter.id))}, ${path.basename(file)})`);
    seenChapter.set(chapter.id, file);
    for (const part of chapter.parts || []) {
      for (const item of part?.items || []) {
        if (!item?.type) continue;
        const key = itemKey(item);
        const owner = keys.get(key);
        if (owner && !owner.startsWith(`${chapter.id}-`)) errors.push(`${item.id}: same question as ${owner}`);
        else if (!owner) keys.set(key, item.id);
      }
    }
  }
  return errors;
}

module.exports = { MIN, ITEM_TYPES, STATUSES, BLANK, validateCourse, validateConcepts, validateSkills, validateChapter, validateAll };

if (require.main === module) {
  const extra = process.argv.slice(2).map((f) => ({ file: path.resolve(f), chapter: require(path.resolve(f)) }));
  const files = loadChapterFiles();
  const all = [...files, ...extra.filter((x) => !files.some((f) => f.file === x.file))];
  const errors = [...validateSkills(), ...validateAll({ files: all })];
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  console.log(`course: ${CHAPTERS.length} chapters · concepts: ${CONCEPTS.length} · chapter files: ${all.length} · ${errors.length ? `${errors.length} error(s)` : 'all valid'}`);
  if (errors.length) process.exitCode = 1;
}
