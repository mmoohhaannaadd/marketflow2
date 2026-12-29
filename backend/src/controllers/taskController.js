const Task = require('../models/Task');
const User = require('../models/User');
const Client = require('../models/Client');
const findTask = require('../utils/findTask');
const AppError = require('../utils/AppError');

const TYPES = ['POST', 'VIDEO', 'PHOTO', 'CAPTION'];
const invalid = (message) => new AppError(400, 'VALIDATION_ERROR', message);

async function create(req, res) {
  const { clientId, assigneeId, title, description, taskType, deadline } = req.body || {};
  if (!clientId || !assigneeId || !String(title || '').trim()) {
    throw invalid('Client, assignee and title are required');
  }
  if (!TYPES.includes(taskType)) throw invalid('Wrong task type');

  const today = new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deadline || '') || deadline < today) {
    throw invalid('Deadline cannot be in the past');
  }

  const client = await Client.findByPk(clientId);
  if (!client || client.isArchived) throw invalid('Client not found');
  const assignee = await User.findByPk(assigneeId);
  if (!assignee || !assignee.isActive || assignee.role !== 'STAFF') {
    throw invalid('Assignee must be an active staff member');
  }

  const task = await Task.create({
    clientId, assigneeId, title, description, taskType, deadline, createdBy: req.user.id,
  });
  res.status(201).json(task);
}

async function start(req, res) {
  const task = await findTask(req.params.id, req.user);
  if (task.assigneeId !== req.user.id) {
    throw new AppError(403, 'FORBIDDEN', 'Only the assignee can start this task');
  }
  res.json(await task.changeStatus('start', req.user.id));
}

async function publish(req, res) {
  const task = await findTask(req.params.id, req.user);
  if (task.status !== 'DONE' || task.publishedAt) {
    throw new AppError(409, 'INVALID_STATE', 'Only an unpublished Done task can be published');
  }
  res.json(await task.update({ publishedAt: new Date() }));
}

module.exports = { create, start, publish };
