// used by sequelize-cli (migrations and seeders)
const { db } = require('./env');

module.exports = { development: db, production: db };
