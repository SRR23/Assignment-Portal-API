const prisma = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = {
  async create({ username, email, password, role }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role
      }
    });
  },

  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email }
    });
  },

  async createRefreshToken(userId) {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    return prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt
      }
    });
  },

  async findRefreshToken(token) {
    return prisma.refreshToken.findUnique({
      where: { token },
      include: { user: true }
    });
  },

  async deleteRefreshToken(token) {
    return prisma.refreshToken.delete({
      where: { token }
    });
  }
};

module.exports = User;