const TaskComment = require('../models/TaskComment');
const findTask = require('../utils/findTask');
const AppError = require('../utils/AppError');

async function submit(req, res) {
  const task = await findTask(req.params.id, req.user);
  if (task.assigneeId !== req.user.id) {
    throw new AppError(403, 'FORBIDDEN', 'Only the assignee can submit this task');
  }
  const url = String(req.body?.deliverableUrl || '');
  if (!/^https?:\/\//.test(url)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'A link to your work is required');
  }
  task.deliverableUrl = url;
  res.json(await task.changeStatus('submit', req.user.id));
}

async function approve(req, res) {
  const task = await findTask(req.params.id, req.user);
  res.json(await task.changeStatus('approve', req.user.id));
}

async function reject(req, res) {
  const task = await findTask(req.params.id, req.user);
  const note = String(req.body?.note || '').trim();
  if (!note) throw new AppError(400, 'VALIDATION_ERROR', 'Write what must change');
  await task.changeStatus('reject', req.user.id);
  await TaskComment.create({ taskId: task.id, authorId: req.user.id, kind: 'REVISION', body: note });
  res.json(task);
}

module.exports = { submit, approve, reject };
