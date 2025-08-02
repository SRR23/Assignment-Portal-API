const prisma = require('../config/db');

const Submission = {
  async findAll(userId, role) {
    return prisma.submission.findMany({
      where: role !== 'instructor' ? { studentId: userId } : {},
      include: {
        assignment: {
          select: { title: true }
        },
        student: {
          select: { username: true }
        }
      }
    });
  },

  async findById(id) {
    return prisma.submission.findUnique({
      where: { id: parseInt(id) },
      include: {
        assignment: {
          select: { title: true }
        },
        student: {
          select: { username: true }
        }
      }
    });
  },

  async create({ assignmentId, studentId, submissionUrl, note }) {
    return prisma.submission.create({
      data: {
        submissionUrl,
        note,
        assignment: {
          connect: { id: parseInt(assignmentId) }
        },
        student: {
          connect: { id: parseInt(studentId) }
        }
      }
    });
  },

  async update(id, { status, feedback }) {
    return prisma.submission.update({
      where: { id: parseInt(id) },
      data: { status, feedback }
    });
  },

  async getStatusAnalytics() {
    const submissions = await prisma.submission.groupBy({
      by: ['status'],
      _count: { id: true }
    });
    const stats = { pending: 0, accepted: 0, rejected: 0 };
    submissions.forEach(s => {
      stats[s.status] = s._count.id;
    });
    return stats;
  }
};

module.exports = Submission;