const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const User = require('../models/User');
const Task = require('../models/Task');
const AppError = require('../utils/AppError');

const TITLES = ['DESIGNER', 'EDITOR', 'PHOTOGRAPHER', 'WRITER'];
const invalid = (message) => new AppError(400, 'VALIDATION_ERROR', message);

async function findUser(id) {
  const user = await User.findByPk(id);
  if (!user) throw new AppError(404, 'NOT_FOUND', 'User not found');
  return user;
}

async function list(req, res) {
  const users = await User.findAll({ order: [['id', 'ASC']] });
  res.json(users.map((u) => u.toSafeJSON()));
}

async function create(req, res) {
  const { fullName, password, staffTitle, role = 'STAFF' } = req.body || {};
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!fullName || !email.includes('@')) throw invalid('Name and email are required');
  if (String(password || '').length < 8) throw invalid('Password needs 8 characters or more');
  if (!['ADMIN', 'STAFF'].includes(role)) throw invalid('Wrong role');
  if (role === 'STAFF' && !TITLES.includes(staffTitle)) throw invalid('Wrong job title');
  if (await User.findOne({ where: { email } })) {
    throw new AppError(409, 'EMAIL_TAKEN', 'This email is already used');
  }

  const user = await User.create({
    fullName,
    email,
    role,
    staffTitle: role === 'STAFF' ? staffTitle : null,
    passwordHash: await bcrypt.hash(password, 10),
  });
  res.status(201).json(user.toSafeJSON());
}

async function update(req, res) {
  const user = await findUser(req.params.id);
  const { staffTitle } = req.body || {};
  if (!TITLES.includes(staffTitle)) throw invalid('Wrong job title');
  await user.update({ staffTitle });
  res.json(user.toSafeJSON());
}

// open tasks must move to another staff member first
async function deactivate(req, res) {
  const user = await findUser(req.params.id);
  if (user.id === req.user.id) throw invalid('You cannot deactivate yourself');

  const open = { assigneeId: user.id, status: { [Op.ne]: 'DONE' } };
  if (await Task.count({ where: open })) {
    const { reassignTo } = req.body || {};
    const other = reassignTo ? await User.findByPk(reassignTo) : null;
    if (!other || !other.isActive || other.role !== 'STAFF' || other.id === user.id) {
      throw new AppError(409, 'HAS_OPEN_TASKS', 'Reassign the open tasks first');
    }
    await Task.update({ assigneeId: other.id }, { where: open });
  }

  await user.update({ isActive: false });
  res.json(user.toSafeJSON());
}

module.exports = { list, create, update, deactivate };
