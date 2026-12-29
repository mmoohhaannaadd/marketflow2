const Task = require('../models/Task');

// count items by a key, for example by status
const countBy = (items, key) =>
  items.reduce((counts, item) => {
    counts[key(item)] = (counts[key(item)] || 0) + 1;
    return counts;
  }, {});

async function dashboard(req, res) {
  const tasks = await Task.findAll({
    include: [
      { association: 'client', attributes: ['companyName'] },
      { association: 'assignee', attributes: ['fullName'] },
    ],
  });
  const today = new Date().toISOString().slice(0, 10);
  res.json({
    byStatus: countBy(tasks, (t) => t.status),
    byAssignee: countBy(tasks, (t) => t.assignee.fullName),
    byClient: countBy(tasks, (t) => t.client.companyName),
    overdue: tasks
      .filter((t) => t.status !== 'DONE' && t.deadline < today)
      .map((t) => ({ id: t.id, title: t.title, deadline: t.deadline })),
  });
}

module.exports = { dashboard };
