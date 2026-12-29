const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();

module.exports = sequelize.define(
  'TaskStatusHistory',
  {
    taskId: { type: DataTypes.INTEGER, allowNull: false },
    changedBy: { type: DataTypes.INTEGER, allowNull: false },
    fromStatus: DataTypes.STRING,
    toStatus: DataTypes.STRING,
  },
  { tableName: 'task_status_history', underscored: true, createdAt: 'changedAt', updatedAt: false }
);
