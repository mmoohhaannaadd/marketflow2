const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { jwtSecret } = require('../config/env');

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

async function login(req, res) {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Email and password are required');
  }

  const wrong = new AppError(401, 'INVALID_CREDENTIALS', 'Wrong email or password');
  const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });
  if (!user || !user.isActive) throw wrong;

  if (user.lockedUntil && user.lockedUntil > new Date()) {
    throw new AppError(403, 'ACCOUNT_LOCKED', 'Too many attempts, try again later');
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    user.failedAttempts += 1;
    if (user.failedAttempts >= MAX_ATTEMPTS) {
      user.lockedUntil = new Date(Date.now() + LOCK_MINUTES * 60 * 1000);
      user.failedAttempts = 0;
    }
    await user.save();
    throw wrong;
  }

  user.failedAttempts = 0;
  user.lockedUntil = null;
  await user.save();

  const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '8h' });
  res.json({ token, user: user.toSafeJSON() });
}

function me(req, res) {
  res.json(req.user.toSafeJSON());
}

module.exports = { login, me };
