const prisma = require('../config/db');

const Assignment = {
  async findAll() {
    return prisma.assignment.findMany({
      include: {
        instructor: {
          select: { username: true }
        }
      }
    });
  },

  async findById(id) {
    return prisma.assignment.findUnique({
      where: { id: parseInt(id) },
      include: {
        instructor: {
          select: { username: true }
        }
      }
    });
  },

  async create({ title, description, deadline, instructorId }) {
    return prisma.assignment.create({
      data: {
        title,
        description,
        deadline: new Date(deadline),
        instructor: {
          connect: { id: parseInt(instructorId) }
        }
      }
    });
  }
};

module.exports = Assignment;