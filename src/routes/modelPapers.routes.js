'use strict';

const { Router } = require('express');
const validate = require('../middleware/validate');
const { requireAuth } = require('../middleware/auth');
const { createSessionLimiter } = require('../middleware/rateLimiters');
const { listQuery, paperParams, startBody } = require('../validators/modelPapers.schemas');
const service = require('../services/modelPapers.service');

// Fixed full-length model papers in the official exam pattern. Anyone can see the list;
// taking a paper needs a signed-in student (the attempt is a stored mock session).
const router = Router();
router.use((_req, res, next) => {
  res.set('Cache-Control', 'private, no-store');
  next();
});

router.get('/', validate({ query: listQuery }), async (req, res) => {
  res.json({ success: true, data: await service.listPapers(req.user?.id ?? null, req.valid.query) });
});

router.post('/:code/start', requireAuth, createSessionLimiter, validate({ params: paperParams, body: startBody }), async (req, res) => {
  res.status(201).json({ success: true, data: await service.startPaper(req.user.id, req.valid.params.code, req.valid.body) });
});

module.exports = router;
