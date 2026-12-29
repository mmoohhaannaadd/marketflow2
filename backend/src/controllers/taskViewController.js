const Task = require('../models/Task');
const TaskComment = require('../models/TaskComment');
const TaskStatusHistory = require('../models/TaskStatusHistory');
const findTask = require('../utils/findTask');
const AppError = require('../utils/AppError');

const include = [
  { association: 'client', attributes: ['id', 'companyName'] },
  { association: 'assignee', attributes: ['id', 'fullName'] },
];

async function list(req, res) {
  const where = {};
  for (const key of ['status', 'clientId', 'assigneeId']) {
    if (req.query[key]) where[key] = String(req.query[key]);
  }
  if (req.query.type) where.taskType = String(req.query.type);
  // staff see only their own tasks, whatever the filter says
  if (req.user.role !== 'ADMIN') where.assigneeId = req.user.id;
  res.json(await Task.findAll({ where, include, order: [['deadline', 'ASC']] }));
}

async function mine(req, res) {
  const where = { assigneeId: req.user.id };
  res.json(await Task.findAll({ where, include, order: [['deadline', 'ASC']] }));
}

async function getOne(req, res) {
  const task = await findTask(req.params.id, req.user);
  res.json(await Task.findByPk(task.id, { include }));
}

async function listComments(req, res) {
  const task = await findTask(req.params.id, req.user);
  res.json(await TaskComment.findAll({ where: { taskId: task.id }, order: [['id', 'ASC']] }));
}

async function addComment(req, res) {
  const task = await findTask(req.params.id, req.user);
  const body = String(req.body?.body || '').trim();
  if (!body) throw new AppError(400, 'VALIDATION_ERROR', 'Comment is empty');
  res.status(201).json(await TaskComment.create({ taskId: task.id, authorId: req.user.id, body }));
}

async function history(req, res) {
  const task = await findTask(req.params.id, req.user);
  res.json(await TaskStatusHistory.findAll({ where: { taskId: task.id }, order: [['id', 'ASC']] }));
}

module.exports = { list, mine, getOne, listComments, addComment, history };
