'use strict';

/**
 * India Knowledge Hub ("ভারত জানো", /learn/gk/india): loads db/india (sections.js, names.json, <section>/<id>.json),
 * checks every file (india.validate.js) and builds what students see. A file that fails the check is reported in
 * `errors` and left out, so one bad file never hides the others. Only PUBLISHED + VERIFIED entities are shown.
 * Format: db/india/README.md · Plan: docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md.
 */

const fs = require('node:fs');
const path = require('node:path');
const books = require('./books');
const { validateEntity, validateSections, flattenNames } = require('./india.validate');
const contentFiles = require('./contentFiles');

// INDIA_DIR lets tests point at a fixture folder.
const ROOT = process.env.INDIA_DIR || path.join(__dirname, '../../db/india');
const BOOKS_ROOT = books.ROOT;
const cache = new Map();

/** Map(book -> Set(chapter codes)) from each study book's table of contents. */
function bookChapters() {
  const out = new Map();
  for (const [book, meta] of Object.entries(books.BOOKS)) {
    const toc = path.join(BOOKS_ROOT, meta.dir, 'toc.js');
    out.set(book, new Set(fs.existsSync(toc) ? freshRequire(toc).CHAPTERS.map((c) => c.code) : []));
  }
  return out;
}

function freshRequire(file) {
  delete require.cache[require.resolve(file)];
  return require(file);
}

const isPublished = (e) => e.status === 'PUBLISHED' && e.verification?.status === 'VERIFIED';
const bnSort = (a, b) => (a.order ?? 1e4) - (b.order ?? 1e4) || a.name.bn.localeCompare(b.name.bn, 'bn');

/**
 * { groups, sections, entities: Map(section -> Map(id -> entity)), names, errors: [{ file, errors }] }.
 * Cached per folder; `fresh` re-reads (tests, admin reload).
 */
const HUB_FILE = (rel) => /\.(json|js)$/.test(rel) && !rel.split('/').some((p) => p.startsWith('_'));

function loadHub({ dir = ROOT, fresh = false } = {}) {
  // A pulled or edited content file shows without a server restart (contentFiles.js).
  const changed = contentFiles.changedSince(`india:${dir}`, dir, HUB_FILE);
  if (!fresh && !changed && cache.has(dir)) return cache.get(dir);
  const errors = [];
  const chapters = bookChapters();
  const sectionsFile = path.join(dir, 'sections.js');
  const { GROUPS = [], SECTIONS = [] } = fs.existsSync(sectionsFile) ? freshRequire(sectionsFile) : {};
  const sectionErrors = validateSections({ GROUPS, SECTIONS }, { chapters });
  if (sectionErrors.length) errors.push({ file: 'sections.js', errors: sectionErrors });

  const namesFile = path.join(dir, 'names.json');
  let names = new Map();
  if (fs.existsSync(namesFile)) {
    const flat = flattenNames(JSON.parse(fs.readFileSync(namesFile, 'utf8')));
    names = flat.names;
    if (flat.errors.length) errors.push({ file: 'names.json', errors: flat.errors });
  }

  // The hub's India map (scripts/content/buildIndiaMap.js): drawn by the frontend, and MAP claims are checked on it.
  const mapFile = path.join(dir, 'maps', 'india.json');
  let map = null;
  if (fs.existsSync(mapFile)) {
    try {
      map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
    } catch (e) {
      errors.push({ file: 'maps/india.json', errors: [{ field: '', code: 'JSON', message: e.message }] });
    }
  }
  const mapStates = map ? new Map(map.states.map((s) => [s.id, s.bounds || []])) : null;
  const mapLayers = map ? Object.fromEntries(['rivers', 'ranges', 'peaks'].map((k) => [k, new Set((map[k] || []).map((x) => x.id))])) : null;

  const entities = new Map();
  for (const section of SECTIONS) {
    const byId = new Map();
    entities.set(section.id, byId);
    const folder = path.join(dir, section.id);
    if (!fs.existsSync(folder)) continue;
    for (const file of fs.readdirSync(folder).filter((f) => f.endsWith('.json') && !f.startsWith('_')).sort()) {
      const rel = `${section.id}/${file}`;
      let entity;
      try {
        entity = JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));
      } catch (e) {
        errors.push({ file: rel, errors: [{ field: '', code: 'JSON', message: e.message }] });
        continue;
      }
      const fileErrors = validateEntity(entity, { section, fileId: file.replace(/\.json$/, ''), names, chapters, mapStates, mapLayers });
      if (fileErrors.length) errors.push({ file: rel, errors: fileErrors });
      else byId.set(entity.id, entity);
    }
  }
  const loaded = { groups: GROUPS, sections: SECTIONS, entities, names, map, errors };
  if (errors.length && process.env.NODE_ENV !== 'test') {
    for (const e of errors) console.warn(`[india] ${e.file}: ${e.errors.map((x) => `${x.field} ${x.code}`).join('; ')}`);
  }
  cache.set(dir, loaded);
  return loaded;
}

// ------------------------------------------------------------------ views (camelCase, as the frontend reads them)

const sectionMeta = (s, count) => ({
  id: s.id,
  group: s.group,
  emoji: s.emoji,
  title: s.title,
  blurb: s.blurb,
  kinds: s.kinds,
  book: s.book,
  practice: s.practice,
  entityCount: count,
  live: count > 0,
});

const published = (loaded, sectionId) => [...(loaded.entities.get(sectionId)?.values() || [])].filter(isPublished).sort(bnSort);

/** Hub home: groups and sections with their published counts. Public and cacheable (no per-student data). */
function hubView(loaded = loadHub()) {
  const sections = loaded.sections.map((s) => sectionMeta(s, published(loaded, s.id).length));
  return {
    groups: loaded.groups,
    sections,
    totals: { sections: sections.length, live: sections.filter((s) => s.live).length, entities: sections.reduce((a, s) => a + s.entityCount, 0) },
  };
}

const card = (e) => {
  const capital = e.groups.flatMap((group) => group.items)
    .find((item) => item.id === 'capital' || item.id === 'ut_capital_detail')?.value;
  return {
    id: e.id,
    kind: e.kind,
    name: e.name,
    summary: e.summary,
    tags: e.tags || [],
    ...(e.images?.[0] ? { image: imageView(e.images[0]) } : {}),
    ...(capital ? { capital } : {}),
  };
};
const visualView = (v) => ({ type: v.type || 'india_map', data: v.data, claims: v.claims, alt: text(v.alt), caption: text(v.caption) });

/** One section: its meta and the published entities as cards. Null for an unknown section. */
function sectionView(sectionId, loaded = loadHub()) {
  const section = loaded.sections.find((s) => s.id === sectionId);
  if (!section) return null;
  const list = published(loaded, sectionId);
  return { section: sectionMeta(section, list.length), entities: list.map(card) };
}

const text = (t) => (t ? { bn: t.bn, ...(t.en && { en: t.en }) } : null);
const imageView = (img) => ({
  src: img.src,
  page: img.page,
  alt: text(img.alt),
  caption: text(img.caption),
  credit: img.credit,
  license: img.license,
});

/** The source shown for MAP claims (facts measured on the hub's own map, not quoted). */
const MAP_SOURCE = Object.freeze({
  id: 'map',
  title: 'ভারত জানো-র মানচিত্র: Natural Earth 1:10m (ভারতের দৃষ্টিকোণে সীমানা) থেকে আঁকা, মানচিত্রে মেপে দেখা',
  publisher: 'Natural Earth (public domain) · scripts/content/buildIndiaMap.js',
  publisherType: 'MAP',
  url: 'https://www.naturalearthdata.com/about/terms-of-use/',
  accessedAt: '2026-12-22',
});
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const bnDigits = (v) => String(v).replace(/\d/g, (d) => BN_DIGITS[d]);
/** 23.5 -> { bn: "২৩°৩০´ উত্তর অক্ষাংশ", en: "23°30' N latitude" }. */
function degreeText(key, value) {
  const d = Math.floor(value);
  const m = Math.round((value - d) * 60);
  const en = `${d}°${m ? `${m}'` : ''} ${key === 'lat' ? 'N latitude' : 'E longitude'}`;
  const bn = `${bnDigits(d)}°${m ? `${bnDigits(m)}´` : ''} ${key === 'lat' ? 'উত্তর অক্ষাংশ' : 'পূর্ব দ্রাঘিমা'}`;
  return { bn, en };
}
/** The sentence shown in the source list for a MAP claim. */
function measured(c, names) {
  const [key] = Object.keys(c.check);
  const line = degreeText(key, c.check[key]);
  const list = (lang) => c.states.map((id) => names.get(id)?.[lang] || id).join(', ');
  return {
    bn: `${line.bn} রেখা মানচিত্রে যে ${bnDigits(c.states.length)}টি রাজ্য/কেন্দ্রশাসিত অঞ্চলের ওপর দিয়ে গেছে (${key === 'lat' ? 'পশ্চিম থেকে পূর্বে' : 'উত্তর থেকে দক্ষিণে'}): ${list('bn')}`,
    en: `On the map, the ${line.en} line crosses these ${c.states.length} states/UTs (${key === 'lat' ? 'west to east' : 'north to south'}): ${list('en')}`,
  };
}

/** One published entity with its groups, claims and sources. Null when missing or not published. */
function entityView(sectionId, id, loaded = loadHub()) {
  const section = loaded.sections.find((s) => s.id === sectionId);
  const e = loaded.entities.get(sectionId)?.get(id);
  if (!section || !e || !isPublished(e)) return null;
  const list = published(loaded, sectionId);
  const at = list.findIndex((x) => x.id === id);
  const neighbour = (x) => (x ? { id: x.id, name: x.name } : null);
  return {
    section: { id: section.id, emoji: section.emoji, title: section.title },
    entity: {
      ...card(e),
      map: e.map ? visualView(e.map) : null,
      images: (e.images || []).map(imageView),
      flashcards: (e.flashcards || []).map((card) => ({
        id: card.id,
        prompt: text(card.prompt),
        answer: text(card.answer),
        explanation: text(card.explanation),
        hint: text(card.hint),
        memory: text(card.memory),
        difficulty: card.difficulty || 'basic',
        topic: card.topic || null,
        source: card.source || null,
        image: card.image ? imageView(card.image) : null,
        claims: card.claims || [],
      })),
      groups: e.groups.map((g) => ({
        id: g.id,
        title: text(g.title),
        visual: g.visual ? visualView(g.visual) : null,
        items: g.items.map((it) => ({
          id: it.id,
          level: it.level,
          label: text(it.label),
          value: text(it.value),
          note: text(it.note),
          claims: it.claims,
          asOf: it.as_of ?? null,
          figureStatus: it.figure_status ?? null,
          reviewBy: it.review_by ?? null,
        })),
      })),
      exam: e.exam ? { traps: (e.exam.traps || []).map(text), memory: text(e.exam.memory), quick: (e.exam.quick || []).map(text) } : null,
      claims: e.claims.map((c) => (c.kind === 'MAP'
        ? { id: c.id, source: MAP_SOURCE.id, page: null, quote: null, measured: measured(c, loaded.names) }
        : { id: c.id, source: c.source, page: c.page ?? null, quote: c.quote })),
      sources: [
        ...e.sources.map((s) => ({ id: s.id, title: s.title, publisher: s.publisher, publisherType: s.publisher_type, url: s.url, accessedAt: s.accessed_at })),
        ...(e.claims.some((c) => c.kind === 'MAP') ? [MAP_SOURCE] : []),
      ],
      verification: { status: e.verification.status, verifiedAt: e.verification.verified_at ?? null },
      bengaliReview: e.bengali_review?.status ?? 'PENDING',
      practice: e.practice || section.practice || null,
    },
    links: { book: e.links?.book || [], facts: e.links?.facts || [] },
    neighbours: { prev: neighbour(list[at - 1]), next: neighbour(list[at + 1]) },
  };
}

/** True when `section/id` is a published entity (progress may only be kept for those). */
function exists(sectionId, id, loaded = loadHub()) {
  const e = loaded.entities.get(sectionId)?.get(id);
  return Boolean(e && isPublished(e));
}

const sectionIds = (loaded = loadHub()) => loaded.sections.map((s) => s.id);

/** The India map for the frontend (bounds are only for checking MAP claims). Null when the map is missing. */
function mapView(loaded = loadHub()) {
  if (!loaded.map) return null;
  const { _note, states, ...rest } = loaded.map;
  return { ...rest, states: states.map(({ bounds, ...s }) => s) };
}

module.exports = { ROOT, loadHub, hubView, sectionView, entityView, mapView, exists, sectionIds, isPublished };
