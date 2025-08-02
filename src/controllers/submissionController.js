const Submission = require('../models/submission');

const getAllSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.findAll(req.user.id, req.user.role);
    res.json(submissions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getSubmissionById = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    if (req.user.role !== 'instructor' && submission.student_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    res.json(submission);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const createSubmission = async (req, res) => {
  const { assignmentId, submissionUrl, note } = req.body; // Use camelCase to match model
  if (!assignmentId || !submissionUrl) {
    return res.status(400).json({ error: 'Assignment ID and submission URL are required' });
  }
  if (isNaN(parseInt(assignmentId))) {
    return res.status(400).json({ error: 'Invalid assignment ID' });
  }
  try {
    const submission = await Submission.create({
      assignmentId,
      studentId: req.user.id, // Ensure studentId is an integer
      submissionUrl,
      note
    });
    res.status(201).json(submission);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const updateSubmission = async (req, res) => {
  const { status, feedback } = req.body;
  if (!status || !['pending', 'accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Valid status is required' });
  }
  try {
    const submission = await Submission.update(req.params.id, { status, feedback });
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    res.json(submission);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getStatusAnalytics = async (req, res) => {
  try {
    const stats = await Submission.getStatusAnalytics();
    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllSubmissions, getSubmissionById, createSubmission, updateSubmission, getStatusAnalytics };