const Task = require('../models/Task');
const AppError = require('./AppError');

// staff can only reach their own tasks
async function findTask(id, user) {
  const task = await Task.findByPk(id);
  if (!task) throw new AppError(404, 'NOT_FOUND', 'Task not found');
  if (user.role !== 'ADMIN' && task.assigneeId !== user.id) {
    throw new AppError(403, 'FORBIDDEN', 'This task is not yours');
  }
  return task;
}

module.exports = findTask;
