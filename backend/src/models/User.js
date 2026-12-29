const { DataTypes } = require('sequelize');
const sequelize = require('../config/database').getInstance();

const User = sequelize.define(
  'User',
  {
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('ADMIN', 'STAFF'), allowNull: false },
    staffTitle: { type: DataTypes.ENUM('DESIGNER', 'EDITOR', 'PHOTOGRAPHER', 'WRITER') },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    failedAttempts: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    lockedUntil: { type: DataTypes.DATE },
  },
  { tableName: 'users', underscored: true, updatedAt: false }
);

// never send the password hash to the browser
User.prototype.toSafeJSON = function () {
  const { id, fullName, email, role, staffTitle, isActive } = this;
  return { id, fullName, email, role, staffTitle, isActive };
};

module.exports = User;
