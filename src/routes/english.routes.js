'use strict';

const { Router } = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { isAdminRequest } = require('../middleware/admin');
const config = require('../config');
const content = require('../services/english/content');
const progress = require('../services/english/progress.service');
const AppError = require('../utils/AppError');

/**
 * English module (docs/ENGLISH_LEARNING_ROADMAP.md §7.2). Reading is open to everyone and nothing is locked;
 * progress is kept for signed-in students (guests keep it in the browser). Drafts are shown when
 * config.english.showDrafts is on, or to an admin with ?preview=1.
 */
const router = Router();

const chapterId = z.string().regex(/^L[0-6]-\d{2}$/);
const partId = z.string().regex(/^L[0-6]-\d{2}-p\d{2}$/);
const previewQuery = z.object({ preview: z.enum(['0', '1']).optional() });

async function previewOf(req) {
  if (config.english.showDrafts) return true;
  return req.valid.query?.preview === '1' && (await isAdminRequest(req));
}

function cacheFor(res, preview) {
  res.set('Cache-Control', preview ? 'private, no-store' : 'public, max-age=300, stale-while-revalidate=900');
}

router.get('/course', validate({ query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  cacheFor(res, preview);
  res.json({ success: true, data: content.getCourse({ preview }) });
});

router.get('/chapters/:id', validate({ params: z.object({ id: chapterId }), query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  const data = content.getChapter(req.valid.params.id, { preview });
  if (!data) throw AppError.notFound('CHAPTER_NOT_FOUND', 'Chapter not found');
  cacheFor(res, preview);
  res.json({ success: true, data });
});

router.get('/parts/:id', validate({ params: z.object({ id: partId }), query: previewQuery }), async (req, res) => {
  const preview = await previewOf(req);
  const data = content.getPart(req.valid.params.id, { preview });
  if (!data) throw AppError.notFound('PART_NOT_FOUND', 'This lesson is not available yet');
  cacheFor(res, preview);
  res.json({ success: true, data });
});

router.get('/progress', requireAuth, validate({ query: previewQuery }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.getProgress(req.user.id, { preview: await previewOf(req) }) });
});

router.put('/progress', requireAuth, validate({
  query: previewQuery,
  body: z.object({
    parts: z.array(z.object({
      id: partId,
      completed: z.boolean().optional(),
      completedAt: z.iso.datetime().optional(),
      bookmarked: z.boolean().optional(),
      seen: z.boolean().optional(),
    })).max(700).default([]),
    last: partId.optional(),
  }),
}), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await progress.saveProgress(req.user.id, req.valid.body, { preview: await previewOf(req) }) });
});

module.exports = router;
