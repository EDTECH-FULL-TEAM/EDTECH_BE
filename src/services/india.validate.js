'use strict';

/**
 * Checks India Knowledge Hub files (db/india/) against the format in db/india/README.md.
 * Every check returns a list of { field, code, message }; an empty list means the file is valid.
 * Plan and owner decisions: docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md.
 */

const { CARDS } = require('./gkTaxonomy');
const { publisherOf, FIGURE_SRC, FIGURE_PAGE, FIGURE_LICENSES } = require('./books.validate');

const SLUG = /^[a-z][a-z0-9_]{1,40}$/;
const CLAIM_ID = /^c\d{2,3}$/;
const SOURCE_ID = /^s\d{1,2}$/;
const FACT_CODE = /^GK-[A-Z]{2,4}-\d{3}$/;
const CHAPTER = /^[A-Z]{3}-\d{2}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const AS_OF = /^(\d{4}|\d{4}-\d{2}-\d{2}|FY\d{4}-\d{2})$/;
const BENGALI = /[ঀ-৿]/;
const STATUSES = ['DRAFT', 'PUBLISHED'];
const VERIFICATION = ['UNVERIFIED', 'NEEDS_REVIEW', 'VERIFIED'];
const FIGURE_STATUS = ['final', 'provisional', 'estimate', 'advance_estimate'];
const PUBLISHER_TYPES = ['OFFICIAL', 'TEXTBOOK', 'INSTITUTIONAL'];
const LEVELS = [1, 2, 3];
const MAX_SUMMARY = 300;
/** Owner decision OD-7 (2026-12-22): official UNESCO World Heritage and Ramsar pages, besides the books' list. */
const INTERNATIONAL = Object.freeze({
  UNESCO: /^https:\/\/whc\.unesco\.org\/\S+$/i,
  RAMSAR: /^https:\/\/(www\.|rsis\.)?ramsar\.org\/\S+$/i,
});
const sourcePublisher = (url = '') => publisherOf(url) || Object.keys(INTERNATIONAL).find((k) => INTERNATIONAL[k].test(url)) || null;

/**
 * Group visuals: SVG infographics drawn by the frontend (`components/india/visuals/`) from the data given here
 * (owner decision OD-2). The drawing only lays out; every word and number comes from `data` and is backed by
 * `claims`. For each type: required text keys, optional text keys, positive numbers, clock times ("HH:MM").
 */
const VISUALS = Object.freeze({
  zones: { text: ['north', 'south', 'limit', 'line', 'upper', 'lower'], optText: ['mainland'] },
  extent: { text: ['north', 'south', 'east', 'west', 'ns', 'ew', 'note', 'share', 'rank_text'], num: ['ns_km', 'ew_km', 'share_percent', 'rank'] },
  clocks: { text: ['from_label', 'from_text', 'to_label', 'to_text', 'diff', 'ruler_start', 'ruler_end', 'ruler_step'], time: ['from_time', 'to_time'], num: ['steps'] },
  compass: { text: ['centre', 'n', 'nw', 'ne', 's'], optText: ['se', 'sw', 'gap'] },
  // Bar chart: one bar per row (value), optionally an older value (before) drawn behind it; `mark` stars a row.
  bars: {
    optText: ['unit', 'now_label', 'before_label'],
    lists: { rows: { min: 2, max: 16, text: ['label', 'value_text'], optText: ['before_text', 'note'], num: ['value'], optNum: ['before'], bool: ['mark'] } },
  },
  // Comparison table: 2–4 column headings, then rows with a label and one cell per column (a, b, c, d).
  compare: {
    optText: ['corner'],
    lists: {
      cols: { min: 2, max: 4, text: ['label'] },
      rows: { min: 2, max: 14, text: ['label', 'a', 'b'], optText: ['c', 'd'] },
    },
  },
  // Timeline: dated rows in order (`when` is printed as written, e.g. "১৮৮৫" or "১৯১৯–২২"); `mark` stars a row.
  timeline: {
    lists: { rows: { min: 3, max: 20, text: ['when', 'label'], optText: ['note'], bool: ['mark'] } },
  },
  // The hub's India map (db/india/maps/india.json): coloured sets of states/UTs, latitude or longitude lines, points,
  // and the map's own physical layers by id: river courses (with source and mouth markers), ranges/plateaus, peaks.
  india_map: {
    lists: {
      highlight: { min: 0, max: 3, text: ['label'], ids: ['states'], tone: ['tone'] },
      lines: { min: 0, max: 8, text: ['label'], optText: ['short'], optNum: ['lat', 'lon'], tone: ['tone'], oneOf: ['lat', 'lon'] },
      points: { min: 0, max: 12, text: ['label'], num: ['lat', 'lon'] },
      rivers: { min: 0, max: 16, ref: ['id', 'rivers'], optText: ['label', 'source_label', 'mouth_label'], tone: ['tone'], bool: ['faint'] },
      ranges: { min: 0, max: 12, ref: ['id', 'ranges'], optText: ['label'], tone: ['tone'] },
      peaks: { min: 0, max: 16, ref: ['id', 'peaks'], optText: ['label'] },
    },
  },
});
const TONES = ['amber', 'sky', 'emerald', 'rose', 'violet'];
/** The map's frame (scripts/content/buildIndiaMap.js FRAME): lines and points must fall inside it. */
const MAP_FRAME = { lat: [5, 38.2], lon: [65.5, 99.5] };
const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
/** The source belongs at the bottom of the page (owner, 2026-12-22), not in the summary. */
const SOURCE_IN_SUMMARY = /NCERT|WBBSE|পাঠ্যবই থেকে|textbook/i;

const nfc = (s) => (typeof s === 'string' ? s.normalize('NFC') : s);
const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** GK card topics and their subtopics, for `practice` links. */
const PRACTICE = new Map();
for (const card of CARDS) for (const topic of card.topics) PRACTICE.set(topic, new Set([...(PRACTICE.get(topic) || []), ...Object.keys(card.subtopics || {})]));

function collector() {
  const errors = [];
  const add = (field, code, message) => errors.push({ field, code, message });
  return { errors, add };
}

/**
 * Bengali-first text (owner decision OD-4): `bn` is required and must be Bengali script unless `allowPlain`
 * (values such as "NH-12" or "8,848"); `en` is optional.
 */
function checkText(add, field, value, { max = 2000, allowPlain = false, required = true } = {}) {
  if (value == null) {
    if (required) add(field, 'REQUIRED', 'missing');
    return;
  }
  if (!isObj(value)) return add(field, 'TEXT', 'must be { bn, en? }');
  const extra = Object.keys(value).filter((k) => !['bn', 'en'].includes(k));
  if (extra.length) add(field, 'TEXT', `unknown language keys: ${extra.join(', ')}`);
  if (typeof value.bn !== 'string' || !value.bn.trim()) return add(`${field}.bn`, 'BN_REQUIRED', 'Bengali text is required');
  if (!allowPlain && !BENGALI.test(value.bn)) add(`${field}.bn`, 'BN_SCRIPT', 'must be written in Bengali script');
  if (value.bn.length > max) add(`${field}.bn`, 'TOO_LONG', `at most ${max} characters`);
  if (value.en != null && (typeof value.en !== 'string' || !value.en.trim())) add(`${field}.en`, 'TEXT', 'English, when present, must be non-empty text');
  if (typeof value.en === 'string' && value.en.length > max) add(`${field}.en`, 'TOO_LONG', `at most ${max} characters`);
}

/** sections.js: every section well formed, ids unique, groups known, links real. */
function validateSections({ GROUPS, SECTIONS }, { chapters = new Map() } = {}) {
  const { errors, add } = collector();
  const groups = new Set((GROUPS || []).map((g) => g.id));
  const seen = new Set();
  (SECTIONS || []).forEach((s, i) => {
    const f = `SECTIONS[${i}]`;
    if (!SLUG.test(s.id || '')) add(`${f}.id`, 'SLUG', 'section id must be a slug');
    if (s.id === 'book' || s.id === 'progress') add(`${f}.id`, 'RESERVED', `"${s.id}" is a reserved path`);
    if (seen.has(s.id)) add(`${f}.id`, 'DUPLICATE', `duplicate section ${s.id}`);
    seen.add(s.id);
    if (!groups.has(s.group)) add(`${f}.group`, 'GROUP', `unknown group ${s.group}`);
    checkText(add, `${f}.title`, s.title, { max: 80 });
    checkText(add, `${f}.blurb`, s.blurb, { max: 200 });
    if (!Array.isArray(s.kinds) || !s.kinds.length || s.kinds.some((k) => !SLUG.test(k))) add(`${f}.kinds`, 'KINDS', 'kinds must be a non-empty list of slugs');
    if (s.book) {
      if (!chapters.has(s.book.book)) add(`${f}.book`, 'BOOK', `unknown book ${s.book.book}`);
      else for (const c of s.book.chapters || []) if (!chapters.get(s.book.book).has(c)) add(`${f}.book`, 'CHAPTER', `${c} is not a chapter of ${s.book.book}`);
    }
    checkPractice(add, `${f}.practice`, s.practice);
  });
  return errors;
}

function checkPractice(add, field, practice) {
  if (practice == null) return;
  if (!isObj(practice) || !PRACTICE.has(practice.topic)) return add(field, 'PRACTICE', `unknown practice topic ${practice?.topic}`);
  if (practice.subtopic != null && !PRACTICE.get(practice.topic).has(practice.subtopic)) {
    add(field, 'PRACTICE', `${practice.subtopic} is not a subtopic of ${practice.topic}`);
  }
}

/**
 * One entity file. `context`:
 *   section   the section object from sections.js (or undefined when the folder is unknown)
 *   fileId    the file name without .json
 *   names     names.json, flattened to Map(id -> { bn, en })
 *   chapters  Map(book -> Set(chapter codes)) from the books' tables of contents
 */
function validateEntity(entity, { section, fileId, names = new Map(), chapters = new Map(), mapStates = null, mapLayers = null } = {}) {
  const { errors, add } = collector();
  if (!isObj(entity)) {
    add('', 'SHAPE', 'entity must be a JSON object');
    return errors;
  }
  const e = entity;
  if (!SLUG.test(e.id || '')) add('id', 'SLUG', 'id must be a slug (a–z, 0–9, _)');
  if (fileId != null && e.id !== fileId) add('id', 'FILE_NAME', `id ${e.id} must equal the file name ${fileId}`);
  if (!section) add('section', 'SECTION', `unknown section ${e.section}`);
  else {
    if (e.section !== section.id) add('section', 'SECTION', `section must be ${section.id} (the folder)`);
    if (!section.kinds.includes(e.kind)) add('kind', 'KIND', `kind must be one of ${section.kinds.join(', ')}`);
  }
  if (!STATUSES.includes(e.status)) add('status', 'STATUS', `status must be ${STATUSES.join(' or ')}`);
  if (e.order != null && !(Number.isInteger(e.order) && e.order >= 0 && e.order < 10000)) add('order', 'ORDER', 'order must be a whole number');

  checkText(add, 'name', e.name, { max: 120 });
  const listed = names.get(e.id);
  if (listed && isObj(e.name)) {
    if (nfc(e.name.bn) !== nfc(listed.bn)) add('name.bn', 'NAME', `must be spelt as in names.json: ${listed.bn}`);
    if (e.name.en != null && e.name.en !== listed.en) add('name.en', 'NAME', `must be spelt as in names.json: ${listed.en}`);
  }
  checkText(add, 'summary', e.summary, { max: MAX_SUMMARY });
  if (isObj(e.summary) && SOURCE_IN_SUMMARY.test(`${e.summary.bn} ${e.summary.en || ''}`)) add('summary', 'SOURCE_IN_SUMMARY', 'name the source in `sources` (shown at the bottom), not in the summary');
  if (e.tags != null && (!Array.isArray(e.tags) || e.tags.some((t) => !SLUG.test(t)))) add('tags', 'TAGS', 'tags must be slugs');

  // Sources and claims first, so items can be checked against them.
  const sourceIds = new Set();
  if (!Array.isArray(e.sources) || !e.sources.length) add('sources', 'REQUIRED', 'at least one source is required');
  (e.sources || []).forEach((s, i) => {
    const f = `sources[${i}]`;
    if (!isObj(s)) return add(f, 'SHAPE', 'source must be an object');
    if (!SOURCE_ID.test(s.id || '')) add(`${f}.id`, 'ID', 'source id must look like s1');
    if (sourceIds.has(s.id)) add(`${f}.id`, 'DUPLICATE', `duplicate source ${s.id}`);
    sourceIds.add(s.id);
    if (typeof s.title !== 'string' || !s.title.trim()) add(`${f}.title`, 'REQUIRED', 'title is required');
    if (typeof s.publisher !== 'string' || !s.publisher.trim()) add(`${f}.publisher`, 'REQUIRED', 'publisher is required');
    if (!PUBLISHER_TYPES.includes(s.publisher_type)) add(`${f}.publisher_type`, 'PUBLISHER_TYPE', `publisher_type must be ${PUBLISHER_TYPES.join(', ')}`);
    if (!sourcePublisher(s.url)) add(`${f}.url`, 'SOURCE_NOT_ALLOWED', 'only NCERT/WBBSE textbooks, official gov.in/nic.in sites, IGNOU/NIOS/e-PG Pathshala, RBI, UNESCO and Ramsar pages (https)');
    if (!DATE.test(s.accessed_at || '')) add(`${f}.accessed_at`, 'DATE', 'accessed_at must be YYYY-MM-DD');
  });

  const claimIds = new Set();
  const usedSources = new Set();
  (e.claims || []).forEach((c, i) => {
    const f = `claims[${i}]`;
    if (!isObj(c)) return add(f, 'SHAPE', 'claim must be an object');
    if (!CLAIM_ID.test(c.id || '')) add(`${f}.id`, 'ID', 'claim id must look like c01');
    if (claimIds.has(c.id)) add(`${f}.id`, 'DUPLICATE', `duplicate claim ${c.id}`);
    claimIds.add(c.id);
    if (c.kind === 'MAP') return checkMapClaim(add, f, c, names, mapStates);
    if (c.kind != null) add(`${f}.kind`, 'CLAIM_KIND', 'kind is only for MAP claims (measured on the hub map)');
    if (!sourceIds.has(c.source)) add(`${f}.source`, 'UNKNOWN_SOURCE', `no source ${c.source}`);
    usedSources.add(c.source);
    if (typeof c.quote !== 'string' || c.quote.trim().length < 8) add(`${f}.quote`, 'QUOTE', 'a verbatim quote from the source is required');
    if (c.page != null && typeof c.page !== 'string') add(`${f}.page`, 'PAGE', 'page must be text such as "p. 3"');
  });
  for (const id of sourceIds) if (!usedSources.has(id)) add('sources', 'UNUSED_SOURCE', `source ${id} is not used by any claim`);

  const usedClaims = new Set();
  const itemIds = new Set();
  // The page's opening map: an india_map without `type`.
  if (e.map != null) {
    if (!isObj(e.map)) add('map', 'SHAPE', 'map must be an object { alt, caption?, claims, data }');
    else if (e.map.type != null) add('map.type', 'UNKNOWN_KEY', 'the page map is always an india_map; leave type out');
    else checkVisual(add, 'map', { type: 'india_map', ...e.map }, claimIds, usedClaims, names, mapLayers);
  }
  checkImages(add, e.images);
  if (e.flashcards != null) {
    if (!Array.isArray(e.flashcards)) add('flashcards', 'SHAPE', 'flashcards must be a list');
    else if (e.flashcards.length > 8) add('flashcards', 'LIST_SIZE', 'at most 8 flashcards');
    const flashcardIds = new Set();
    (e.flashcards || []).forEach((card, i) => {
      const f = `flashcards[${i}]`;
      if (!isObj(card)) return add(f, 'SHAPE', 'flashcard must be an object');
      if (!SLUG.test(card.id || '')) add(`${f}.id`, 'SLUG', 'flashcard id must be a slug');
      if (flashcardIds.has(card.id)) add(`${f}.id`, 'DUPLICATE', 'duplicate flashcard id');
      flashcardIds.add(card.id);
      checkText(add, `${f}.prompt`, card.prompt, { max: 160 });
      checkText(add, `${f}.answer`, card.answer, { max: 240 });
      checkText(add, `${f}.explanation`, card.explanation, { max: 500 });
      checkText(add, `${f}.hint`, card.hint, { max: 300, required: false });
      checkText(add, `${f}.memory`, card.memory, { max: 300, required: false });
      if (card.difficulty != null && !['basic', 'moderate', 'advanced'].includes(card.difficulty)) {
        add(`${f}.difficulty`, 'DIFFICULTY', 'difficulty must be basic, moderate or advanced');
      }
      if (!Array.isArray(card.claims) || !card.claims.length) add(`${f}.claims`, 'NO_CLAIM', 'every flashcard needs a source-backed claim');
      for (const claim of card.claims || []) {
        if (!claimIds.has(claim)) add(`${f}.claims`, 'UNKNOWN_CLAIM', `no claim ${claim}`);
        usedClaims.add(claim);
      }
      if (card.image != null) {
        if (!isObj(card.image)) add(`${f}.image`, 'SHAPE', 'flashcard image must be an object');
        else checkImages(add, [card.image]);
      }
    });
  }
  if (!Array.isArray(e.groups) || !e.groups.length) add('groups', 'REQUIRED', 'at least one group of facts is required');
  const groupIds = new Set();
  (e.groups || []).forEach((g, gi) => {
    const gf = `groups[${gi}]`;
    if (!isObj(g)) return add(gf, 'SHAPE', 'group must be an object');
    if (!SLUG.test(g.id || '')) add(`${gf}.id`, 'SLUG', 'group id must be a slug');
    if (groupIds.has(g.id)) add(`${gf}.id`, 'DUPLICATE', `duplicate group ${g.id}`);
    groupIds.add(g.id);
    checkText(add, `${gf}.title`, g.title, { max: 80 });
    if (g.visual != null) checkVisual(add, `${gf}.visual`, g.visual, claimIds, usedClaims, names, mapLayers);
    if (!Array.isArray(g.items) || !g.items.length) add(`${gf}.items`, 'REQUIRED', 'a group needs at least one item');
    (g.items || []).forEach((it, ii) => {
      const f = `${gf}.items[${ii}]`;
      if (!isObj(it)) return add(f, 'SHAPE', 'item must be an object');
      if (!SLUG.test(it.id || '')) add(`${f}.id`, 'SLUG', 'item id must be a slug');
      if (itemIds.has(it.id)) add(`${f}.id`, 'DUPLICATE', `duplicate item id ${it.id} (ids are unique in the entity)`);
      itemIds.add(it.id);
      if (!LEVELS.includes(it.level)) add(`${f}.level`, 'LEVEL', 'level must be 1, 2 or 3');
      checkText(add, `${f}.label`, it.label, { max: 120 });
      checkText(add, `${f}.value`, it.value, { max: 1200, allowPlain: true });
      checkText(add, `${f}.note`, it.note, { max: 600, required: false });
      if (!Array.isArray(it.claims) || !it.claims.length) add(`${f}.claims`, 'NO_CLAIM', 'every fact needs at least one claim');
      for (const c of it.claims || []) {
        if (!claimIds.has(c)) add(`${f}.claims`, 'UNKNOWN_CLAIM', `no claim ${c}`);
        usedClaims.add(c);
      }
      const dynamic = it.as_of != null || it.figure_status != null || it.review_by != null;
      if (dynamic) {
        if (!AS_OF.test(it.as_of || '')) add(`${f}.as_of`, 'AS_OF', 'as_of must be YYYY, YYYY-MM-DD or FY2024-25');
        if (!FIGURE_STATUS.includes(it.figure_status)) add(`${f}.figure_status`, 'FIGURE_STATUS', `figure_status must be ${FIGURE_STATUS.join(', ')}`);
        if (!DATE.test(it.review_by || '')) add(`${f}.review_by`, 'REVIEW_BY', 'review_by must be YYYY-MM-DD');
      }
    });
  });
  for (const id of claimIds) if (!usedClaims.has(id)) add('claims', 'UNUSED_CLAIM', `claim ${id} is not used by any item`);

  if (e.exam != null) {
    if (!isObj(e.exam)) add('exam', 'SHAPE', 'exam must be an object');
    else {
      (e.exam.traps || []).forEach((t, i) => checkText(add, `exam.traps[${i}]`, t, { max: 400 }));
      checkText(add, 'exam.memory', e.exam.memory, { max: 400, required: false });
      (e.exam.quick || []).forEach((t, i) => checkText(add, `exam.quick[${i}]`, t, { max: 300 }));
    }
  }

  if (e.links != null) {
    if (!isObj(e.links)) add('links', 'SHAPE', 'links must be an object');
    else {
      (e.links.book || []).forEach((b, i) => {
        const f = `links.book[${i}]`;
        if (!chapters.has(b?.book)) return add(f, 'BOOK', `unknown book ${b?.book}`);
        if (!CHAPTER.test(b.chapter || '') || !chapters.get(b.book).has(b.chapter)) add(`${f}.chapter`, 'CHAPTER', `${b.chapter} is not a chapter of ${b.book}`);
        if (b.section != null && !SLUG.test(b.section)) add(`${f}.section`, 'SLUG', 'section must be a slug');
      });
      (e.links.facts || []).forEach((code, i) => {
        if (!FACT_CODE.test(code)) add(`links.facts[${i}]`, 'FACT_CODE', 'fact codes look like GK-GEO-012');
      });
    }
  }
  checkPractice(add, 'practice', e.practice);

  const v = e.verification;
  if (!isObj(v) || !VERIFICATION.includes(v.status)) add('verification.status', 'VERIFICATION', `verification.status must be ${VERIFICATION.join(', ')}`);
  if (e.status === 'PUBLISHED' && v?.status !== 'VERIFIED') add('status', 'NOT_VERIFIED', 'only a VERIFIED entity can be PUBLISHED');
  if (v?.status === 'VERIFIED' && !DATE.test(v.verified_at || '')) add('verification.verified_at', 'DATE', 'a VERIFIED entity needs verified_at (YYYY-MM-DD)');
  if (e.bengali_review != null && !['PENDING', 'REVIEWED'].includes(e.bengali_review.status)) add('bengali_review.status', 'REVIEW', 'bengali_review.status must be PENDING or REVIEWED');

  const text = JSON.stringify([e.name, e.summary, e.groups, e.exam]);
  if (/\bPYQ\b|previous[- ]year question|বিগত বছরের প্রশ্ন/i.test(text)) add('', 'PYQ_CLAIM', 'hub text must not call anything a PYQ; practice links come from the question bank');
  return errors;
}

/** One group visual: a known type, its data keys, alt text for screen readers, and claims behind it. */
function checkVisual(add, f, v, claimIds, usedClaims, names = new Map(), mapLayers = null) {
  if (!isObj(v)) return add(f, 'SHAPE', 'visual must be an object');
  const spec = VISUALS[v.type];
  if (!spec) return add(`${f}.type`, 'VISUAL_TYPE', `visual type must be one of ${Object.keys(VISUALS).join(', ')}`);
  checkText(add, `${f}.alt`, v.alt, { max: 400 });
  checkText(add, `${f}.caption`, v.caption, { max: 300, required: false });
  if (!Array.isArray(v.claims) || !v.claims.length) add(`${f}.claims`, 'NO_CLAIM', 'a visual needs at least one claim');
  for (const c of v.claims || []) {
    if (!claimIds.has(c)) add(`${f}.claims`, 'UNKNOWN_CLAIM', `no claim ${c}`);
    usedClaims.add(c);
  }
  const data = isObj(v.data) ? v.data : {};
  if (!isObj(v.data)) add(`${f}.data`, 'SHAPE', 'data must be an object');
  const known = new Set([...(spec.text || []), ...(spec.optText || []), ...(spec.num || []), ...(spec.time || []), ...Object.keys(spec.lists || {})]);
  for (const k of Object.keys(data)) if (!known.has(k)) add(`${f}.data.${k}`, 'UNKNOWN_KEY', `not used by a ${v.type} visual`);
  for (const [k, ls] of Object.entries(spec.lists || {})) checkList(add, `${f}.data.${k}`, data[k], ls, names, mapLayers);
  for (const k of spec.text || []) checkText(add, `${f}.data.${k}`, data[k], { max: 120, allowPlain: true });
  for (const k of spec.optText || []) checkText(add, `${f}.data.${k}`, data[k], { max: 120, allowPlain: true, required: false });
  for (const k of spec.num || []) if (!(typeof data[k] === 'number' && data[k] > 0)) add(`${f}.data.${k}`, 'NUMBER', 'must be a positive number');
  for (const k of spec.time || []) if (!CLOCK.test(data[k] || '')) add(`${f}.data.${k}`, 'TIME', 'must be a clock time HH:MM');
  if (v.type === 'compare' && Array.isArray(data.cols) && Array.isArray(data.rows)) {
    const cells = ['a', 'b', 'c', 'd'].slice(0, data.cols.length);
    data.rows.forEach((row, i) => {
      if (!isObj(row)) return;
      for (const k of ['c', 'd']) {
        if (cells.includes(k) && row[k] == null) add(`${f}.data.rows[${i}].${k}`, 'REQUIRED', `one cell per column (${data.cols.length} columns)`);
        if (!cells.includes(k) && row[k] != null) add(`${f}.data.rows[${i}].${k}`, 'UNKNOWN_KEY', `only ${data.cols.length} columns`);
      }
    });
  }
}

/** Page photos: Wikimedia Commons files with credit and an allowed licence (as for book figures), 0–4 of them. */
function checkImages(add, images) {
  if (images == null) return;
  if (!Array.isArray(images)) return add('images', 'SHAPE', 'images must be a list');
  if (images.length > 4) add('images', 'LIST_SIZE', 'at most 4 images');
  const seen = new Set();
  images.forEach((img, i) => {
    const f = `images[${i}]`;
    if (!isObj(img)) return add(f, 'SHAPE', 'image must be an object');
    for (const k of Object.keys(img)) if (!['src', 'page', 'alt', 'caption', 'credit', 'license'].includes(k)) add(`${f}.${k}`, 'UNKNOWN_KEY', 'not an image key');
    if (!FIGURE_SRC.test(img.src || '')) add(`${f}.src`, 'SRC_NOT_ALLOWED', 'src must be a Wikimedia Commons file (upload.wikimedia.org, no query string)');
    if (seen.has(img.src)) add(`${f}.src`, 'DUPLICATE', 'same image twice');
    seen.add(img.src);
    if (!FIGURE_PAGE.test(img.page || '')) add(`${f}.page`, 'PAGE_REQUIRED', 'page must be the https://commons.wikimedia.org/wiki/File:… page');
    if (!FIGURE_LICENSES.includes(img.license)) add(`${f}.license`, 'LICENSE_NOT_ALLOWED', `license must be one of ${FIGURE_LICENSES.join(', ')}`);
    if (typeof img.credit !== 'string' || !img.credit.trim() || img.credit.length > 200) add(`${f}.credit`, 'REQUIRED', 'credit (author) is required, at most 200 characters');
    checkText(add, `${f}.alt`, img.alt, { max: 300 });
    checkText(add, `${f}.caption`, img.caption, { max: 300 });
  });
}

const isPlace = (names, id) => ['states', 'union_territories'].includes(names.get(id)?.group);
const inFrame = (key, v) => typeof v === 'number' && v >= MAP_FRAME[key][0] && v <= MAP_FRAME[key][1];

/** A list inside visual data (bars rows, map lines…): each row's keys by type, state ids from names.json. */
function checkList(add, f, list, spec, names, mapLayers = null) {
  if (list == null && !spec.min) return;
  if (!Array.isArray(list)) return add(f, 'SHAPE', 'must be a list');
  if (list.length < (spec.min ?? 1) || list.length > spec.max) add(f, 'LIST_SIZE', `needs ${spec.min ?? 1}–${spec.max} rows`);
  const known = new Set([...['text', 'optText', 'num', 'optNum', 'bool', 'ids', 'tone'].flatMap((t) => spec[t] || []), ...(spec.ref ? [spec.ref[0]] : [])]);
  list.forEach((row, i) => {
    const rf = `${f}[${i}]`;
    if (!isObj(row)) return add(rf, 'SHAPE', 'row must be an object');
    for (const k of Object.keys(row)) if (!known.has(k)) add(`${rf}.${k}`, 'UNKNOWN_KEY', 'not a key of this list');
    for (const k of spec.text || []) checkText(add, `${rf}.${k}`, row[k], { max: 160, allowPlain: true });
    for (const k of spec.optText || []) checkText(add, `${rf}.${k}`, row[k], { max: 160, allowPlain: true, required: false });
    const numOk = (k) => (k === 'lat' || k === 'lon' ? inFrame(k, row[k]) : typeof row[k] === 'number' && row[k] > 0);
    for (const k of spec.num || []) if (!numOk(k)) add(`${rf}.${k}`, 'NUMBER', k === 'lat' || k === 'lon' ? `must be inside the map (${MAP_FRAME[k].join('–')})` : 'must be a positive number');
    for (const k of spec.optNum || []) if (row[k] != null && !numOk(k)) add(`${rf}.${k}`, 'NUMBER', k === 'lat' || k === 'lon' ? `must be inside the map (${MAP_FRAME[k].join('–')})` : 'must be a positive number');
    for (const k of spec.bool || []) if (row[k] != null && typeof row[k] !== 'boolean') add(`${rf}.${k}`, 'BOOLEAN', 'must be true or false');
    for (const k of spec.tone || []) if (row[k] != null && !TONES.includes(row[k])) add(`${rf}.${k}`, 'TONE', `tone must be ${TONES.join(', ')}`);
    for (const k of spec.ids || []) {
      if (!Array.isArray(row[k]) || !row[k].length) add(`${rf}.${k}`, 'REQUIRED', 'list the state/UT ids (names.json)');
      else for (const id of row[k]) if (!isPlace(names, id)) add(`${rf}.${k}`, 'UNKNOWN_PLACE', `${id} is not a state or union territory in names.json`);
    }
    if (spec.oneOf && spec.oneOf.filter((k) => row[k] != null).length !== 1) add(rf, 'ONE_OF', `give exactly one of ${spec.oneOf.join(', ')}`);
    if (spec.ref) {
      const [key, layer] = spec.ref;
      if (!mapLayers) add(rf, 'NO_MAP', `${layer} need the hub map (db/india/maps/india.json)`);
      else if (!mapLayers[layer]?.has(row[key])) add(`${rf}.${key}`, 'UNKNOWN_FEATURE', `${row[key]} is not one of the map's ${layer} (scripts/content/buildIndiaMap.js)`);
    }
  });
}

/**
 * A MAP claim: a fact measured on the hub's own map instead of quoted, e.g. which states a latitude crosses.
 * { id, kind: "MAP", check: { lat } | { lon }, states: [...] } — the list must equal what the map gives.
 */
function checkMapClaim(add, f, c, names, mapStates) {
  const check = isObj(c.check) ? c.check : {};
  const keys = Object.keys(check);
  if (keys.length !== 1 || !['lat', 'lon'].includes(keys[0]) || !inFrame(keys[0], check[keys[0]])) {
    return add(`${f}.check`, 'MAP_CHECK', 'check must be { lat } or { lon } inside the map');
  }
  if (!Array.isArray(c.states) || !c.states.length) return add(`${f}.states`, 'REQUIRED', 'list the states the line crosses');
  for (const id of c.states) if (!isPlace(names, id)) add(`${f}.states`, 'UNKNOWN_PLACE', `${id} is not a state or union territory in names.json`);
  if (!mapStates) return add(f, 'NO_MAP', 'MAP claims need the hub map (db/india/maps/india.json)');
  const want = crossing(mapStates, keys[0], check[keys[0]]);
  const got = new Set(c.states);
  const missing = want.filter((id) => !got.has(id));
  const extra = c.states.filter((id) => !want.includes(id));
  if (missing.length || extra.length) add(`${f}.states`, 'MAP_MISMATCH', `the map gives ${want.join(', ')}${missing.length ? `; missing ${missing.join(', ')}` : ''}${extra.length ? `; not crossed: ${extra.join(', ')}` : ''}`);
}

/**
 * States whose land a latitude (or longitude) line crosses, from each polygon's lon/lat bounds (a connected
 * polygon spans a line exactly when its bounds do), ordered west→east (latitude) or north→south (longitude).
 */
function crossing(mapStates, key, value) {
  const [lo, hi] = key === 'lat' ? [1, 3] : [0, 2];
  const hits = [];
  for (const [id, parts] of mapStates) {
    const part = parts.find((b) => b[lo] < value && value < b[hi]);
    if (part) hits.push([id, key === 'lat' ? part[0] : -part[3]]);
  }
  return hits.sort((a, b) => a[1] - b[1]).map(([id]) => id);
}

/** names.json flattened to Map(id -> { bn, en, group }). Also checks its shape. */
function flattenNames(json) {
  const names = new Map();
  const { errors, add } = collector();
  for (const [group, entries] of Object.entries(json || {})) {
    if (group.startsWith('_')) continue;
    if (!isObj(entries)) {
      add(group, 'SHAPE', 'each group must be an object of id -> { bn, en }');
      continue;
    }
    for (const [id, name] of Object.entries(entries)) {
      if (!SLUG.test(id)) add(`${group}.${id}`, 'SLUG', 'id must be a slug');
      if (names.has(id)) add(`${group}.${id}`, 'DUPLICATE', `${id} is listed twice`);
      checkText(add, `${group}.${id}`, name, { max: 120 });
      if (typeof name?.en !== 'string' || !name.en.trim()) add(`${group}.${id}.en`, 'REQUIRED', 'names.json needs the English spelling too');
      names.set(id, { bn: nfc(name?.bn), en: name?.en, group });
    }
  }
  return { names, errors };
}

module.exports = { validateEntity, validateSections, flattenNames, sourcePublisher, crossing, SLUG, VISUALS, TONES };
