const express = require('express');
const { getAssignments, getAssignmentById, createAssignment } = require('../controllers/assignmentController');
const { authenticate, restrictTo } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticate, getAssignments); // Changed getAllAssignments to getAssignments
router.get('/:id', authenticate, getAssignmentById);
router.post('/', authenticate, restrictTo('instructor'), createAssignment);

module.exports = router;