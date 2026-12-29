const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();
const User = require('./User');
const Client = require('./Client');
const TaskStatusHistory = require('./TaskStatusHistory');
const states = require('./taskStates');

const Task = sequelize.define(
  'Task',
  {
    clientId: { type: DataTypes.INTEGER, allowNull: false },
    assigneeId: { type: DataTypes.INTEGER, allowNull: false },
    createdBy: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: DataTypes.TEXT,
    taskType: { type: DataTypes.ENUM('POST', 'VIDEO', 'PHOTO', 'CAPTION'), allowNull: false },
    status: {
      type: DataTypes.ENUM('TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'),
      allowNull: false,
      defaultValue: 'TODO',
    },
    deadline: { type: DataTypes.DATEONLY, allowNull: false },
    deliverableUrl: DataTypes.STRING,
    publishedAt: DataTypes.DATE,
  },
  { tableName: 'tasks', underscored: true }
);

Task.belongsTo(Client, { as: 'client', foreignKey: 'clientId' });
Task.belongsTo(User, { as: 'assignee', foreignKey: 'assigneeId' });

// the current state decides if the action is allowed
Task.prototype.changeStatus = async function (action, userId) {
  const from = this.status;
  const to = states[from][action]();
  this.status = to;
  await this.save();
  await TaskStatusHistory.create({ taskId: this.id, changedBy: userId, fromStatus: from, toStatus: to });
  return this;
};

module.exports = Task;
