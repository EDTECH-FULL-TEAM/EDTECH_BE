'use strict';

const { Router } = require('express');
const { z } = require('zod');
const validate = require('../middleware/validate');
const { getRoadmap } = require('../services/roadmap.service');

// The study order of an exam. Anyone can read it; a signed-in student also sees their progress.
const router = Router();
const params = z.object({ examCode: z.string().regex(/^[A-Z0-9_]{2,40}$/) }).strict();
const query = z.object({ tz: z.coerce.number().int().min(-720).max(840).default(330) }).strict();

router.get('/:examCode', validate({ params, query }), async (req, res) => {
  res.set('Cache-Control', 'private, no-store');
  res.json({ success: true, data: await getRoadmap(req.user?.id ?? null, req.valid.params.examCode, req.valid.query) });
});

module.exports = router;
