'use strict';

const { Router } = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const AppError = require('../utils/AppError');
const india = require('../services/india');
const progress = require('../services/indiaProgress.service');
const books = require('../services/books');
const { GkFact } = require('../models');
const { compactLocalized } = require('../services/presenters');

// India Knowledge Hub ("ভারত জানো"). Reading is open to everyone and cacheable; progress is kept for signed-in
// students. Content: db/india (services/india.js). Plan: docs/INDIA_KNOWLEDGE_HUB_ROADMAP.md.
const router = Router();

const sectionParam = z.string().refine((s) => india.sectionIds().includes(s), { message: 'unknown section' });
const entityParam = z.string().regex(/^[a-z][a-z0-9_]{1,40}$/);
// Short, so a new or changed page reaches every browser within a minute or two.
const publicCache = (res) => res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=60');

/** Book links with chapter and section titles, only for chapters students can open; facts only when published. */
async function resolveLinks({ book, facts }) {
  const bookLinks = [];
  for (const link of book) {
    const toc = books.getBook(link.book);
    const ch = toc?.chapters.find((c) => c.code === link.chapter && c.available);
    if (!ch) continue;
    const sectionTitle = (link.section && ch.sections?.find((s) => s.id === link.section)?.heading) || null;
    bookLinks.push({ book: link.book, chapter: link.chapter, section: link.section ?? null, title: ch.title, sectionTitle });
  }
  const rows = facts.length ? await GkFact.find({ code: { $in: facts }, status: 'PUBLISHED' }).select('code title').lean() : [];
  const byCode = new Map(rows.map((f) => [f.code, compactLocalized(f.title)]));
  return { book: bookLinks, facts: facts.filter((c) => byCode.has(c)).map((code) => ({ code, title: byCode.get(code) })) };
}

router.get('/', (_req, res) => {
  publicCache(res);
  res.json({ success: true, data: india.hubView() });
});

// Search across every published page (hub home): ?q=, at least 2 letters.
router.get('/search', validate({ query: z.object({ q: z.string().trim().min(2).max(80) }) }), (req, res) => {
  publicCache(res);
  res.json({ success: true, data: india.searchView(req.valid.query.q) });
});

// The India map (outline, states, neighbours, projection), drawn by the frontend's india_map visuals.
router.get('/map', (_req, res) => {
  const map = india.mapView();
  if (!map) throw AppError.notFound('MAP_NOT_FOUND', 'India map not built');
  publicCache(res);
  res.json({ success: true, data: map });
});

router.get('/progress', requireAuth, async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.getProgress(req.user.id) });
});

router.put('/progress/:section/:id', requireAuth, validate({
  params: z.object({ section: sectionParam, id: entityParam }),
  body: z.object({
    studied: z.boolean().optional(),
    bookmarked: z.boolean().optional(),
    viewed: z.literal(true).optional(),
  }).strict().refine((b) => Object.keys(b).length > 0, { message: 'nothing to save' }),
}), async (req, res) => {
  const { section, id } = req.valid.params;
  if (!india.exists(section, id)) throw AppError.notFound('INDIA_ENTITY_NOT_FOUND', 'Not found in the India Knowledge Hub');
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.update(req.user.id, section, id, req.valid.body) });
});

router.put('/flashcards/:section/:id/:cardId', requireAuth, validate({
  params: z.object({
    section: sectionParam,
    id: entityParam,
    cardId: z.string().regex(/^[a-z][a-z0-9_]{1,60}$/),
  }),
  body: z.object({ rating: z.enum(['again', 'hard', 'good', 'easy']) }).strict(),
}), async (req, res) => {
  const { section, id, cardId } = req.valid.params;
  const entity = india.entityView(section, id);
  if (!entity || !entity.entity.flashcards?.some((card) => card.id === cardId)) {
    throw AppError.notFound('INDIA_FLASHCARD_NOT_FOUND', 'Flashcard not found');
  }
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.updateFlashcard(req.user.id, section, id, cardId, req.valid.body.rating) });
});

router.get('/:section', validate({ params: z.object({ section: sectionParam }) }), (req, res) => {
  publicCache(res);
  res.json({ success: true, data: india.sectionView(req.valid.params.section) });
});

router.get('/:section/:id', validate({ params: z.object({ section: sectionParam, id: entityParam }) }), async (req, res) => {
  const data = india.entityView(req.valid.params.section, req.valid.params.id);
  if (!data) throw AppError.notFound('INDIA_ENTITY_NOT_FOUND', 'Not found in the India Knowledge Hub');
  publicCache(res);
  res.json({ success: true, data: { ...data, links: await resolveLinks(data.links) } });
});

module.exports = router;
