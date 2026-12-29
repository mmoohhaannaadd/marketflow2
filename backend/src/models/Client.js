const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();

const Client = sequelize.define(
  'Client',
  {
    companyName: { type: DataTypes.STRING, allowNull: false },
    industry: DataTypes.STRING,
    contactName: DataTypes.STRING,
    contactPhone: DataTypes.STRING,
    contentPlan: DataTypes.TEXT,
    isArchived: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    createdBy: DataTypes.INTEGER,
  },
  { tableName: 'clients', underscored: true, updatedAt: false }
);

module.exports = Client;
