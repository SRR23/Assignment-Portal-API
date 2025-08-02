const Assignment = require('../models/assignment');

const createAssignment = async (req, res) => {
  const { title, description, deadline } = req.body;
  const instructorId = req.user.id; // Get instructorId from authenticated user
  if (!title || !deadline) {
    return res.status(400).json({ error: 'Title and deadline are required' });
  }
  try {
    const assignment = await Assignment.create({
      title,
      description,
      deadline,
      instructorId
    });
    res.status(201).json(assignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.findAll();
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

const getAssignmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found' });
    }
    res.json(assignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { createAssignment, getAssignments, getAssignmentById };