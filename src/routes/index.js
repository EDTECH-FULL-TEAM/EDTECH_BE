'use strict';

const { Router } = require('express');
const { apiLimiter } = require('../middleware/rateLimiters');
const { optionalAuth } = require('../middleware/auth');

const router = Router();

// Resolve identity first so the global limiter can key by user.
router.use(optionalAuth, apiLimiter);
router.use('/auth', require('./auth.routes'));
router.use('/me', require('./me.routes'));
router.use('/catalog', require('./catalog.routes'));
router.use('/question-bank', require('./questionBank.routes'));
router.use('/practice', require('./practice.routes'));
router.use('/learn', require('./learn.routes'));
router.use('/gk', require('./gk.routes'));
router.use('/books', require('./books.routes'));
router.use('/india', require('./india.routes'));
// Same content on every system: compare this fingerprint between two servers (services/contentStatus.service.js).
router.get('/content-status', async (req, res) => {
  await require('../services/bookAdmin.service').ensureFresh().catch(() => {});
  res.set('Cache-Control', 'no-store');
  res.json(require('../services/contentStatus.service').contentStatus());
});
router.use('/admin/gk', require('./gkAdmin.routes'));
router.use('/admin/books', require('./bookAdmin.routes'));
router.use('/vocabulary', require('./vocabulary.routes'));
router.use('/english', require('./english.routes'));
router.use('/review', require('./review.routes'));
router.use('/challenge', require('./challenge.routes'));
router.use('/mock', require('./mock.routes'));
router.use('/mock-papers', require('./mockPapers.routes'));
router.use('/model-papers', require('./modelPapers.routes'));
router.use('/roadmap', require('./roadmap.routes'));
router.use('/custom-tests', require('./customTest.routes'));
router.use('/pyq', require('./pyq.routes'));
router.use('/plan', require('./plan.routes'));
router.use('/course', require('./course.routes'));
router.use('/admin/vocabulary', require('./vocabularyAdmin.routes'));
router.use('/admin/mock-papers', require('./mockPapersAdmin.routes'));
router.use('/admin', require('./admin.routes'));

module.exports = router;
