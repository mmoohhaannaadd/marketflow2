const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();

module.exports = sequelize.define(
  'TaskComment',
  {
    taskId: { type: DataTypes.INTEGER, allowNull: false },
    authorId: { type: DataTypes.INTEGER, allowNull: false },
    kind: { type: DataTypes.ENUM('NOTE', 'REVISION'), allowNull: false, defaultValue: 'NOTE' },
    body: { type: DataTypes.TEXT, allowNull: false },
  },
  { tableName: 'task_comments', underscored: true, updatedAt: false }
);
