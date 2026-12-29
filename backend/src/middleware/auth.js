const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { jwtSecret } = require('../config/env');

// checks the token, then puts the user in req.user
async function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  let payload;
  try {
    if (type !== 'Bearer') throw new Error('no token');
    payload = jwt.verify(token, jwtSecret);
  } catch {
    throw new AppError(401, 'UNAUTHORIZED', 'Login is required');
  }

  const user = await User.findByPk(payload.id);
  if (!user || !user.isActive) throw new AppError(401, 'UNAUTHORIZED', 'Login is required');
  req.user = user;
  next();
}

// RBAC: requireRole('ADMIN')
const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) throw new AppError(403, 'FORBIDDEN', 'You are not allowed');
  next();
};

module.exports = { requireAuth, requireRole };
