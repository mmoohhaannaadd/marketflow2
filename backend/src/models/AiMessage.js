const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();

module.exports = sequelize.define(
  'AiMessage',
  {
    clientId: { type: DataTypes.INTEGER, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    role: { type: DataTypes.ENUM('USER', 'ASSISTANT'), allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
  },
  { tableName: 'ai_messages', underscored: true, updatedAt: false }
);
