const express = require('express');
  const { getAllSubmissions, getSubmissionById, createSubmission, updateSubmission, getStatusAnalytics } = require('../controllers/submissionController');
  const { authenticate, restrictTo } = require('../middleware/auth');
  const router = express.Router();

  router.get('/', authenticate, getAllSubmissions);
  router.get('/:id', authenticate, getSubmissionById);
  router.post('/', authenticate, restrictTo('student'), createSubmission);
  router.put('/:id', authenticate, restrictTo('instructor'), updateSubmission);
  router.get('/analytics/status', authenticate, restrictTo('instructor'), getStatusAnalytics);

  module.exports = router;