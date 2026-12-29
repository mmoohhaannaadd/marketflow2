// Design pattern: Singleton
// The whole app shares ONE database connection object.
const { Sequelize } = require('sequelize');
const env = require('./env');

class Database {
  static instance = null;

  static getInstance() {
    if (!Database.instance) {
      Database.instance =
        process.env.NODE_ENV === 'test'
          ? new Sequelize({ dialect: 'sqlite', storage: ':memory:', logging: false })
          : new Sequelize(env.db);
    }
    return Database.instance;
  }
}

module.exports = Database;
