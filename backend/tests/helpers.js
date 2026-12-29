// shared setup for integration tests
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../src/models/User');
const sequelize = require('../src/config/database').getInstance();

async function makeUser(email, role) {
  const passwordHash = await bcrypt.hash('secret123', 4);
  const user = await User.create({ fullName: email, email, passwordHash, role });
  const token = jwt.sign({ id: user.id, role }, process.env.JWT_SECRET);
  return { user, auth: { Authorization: `Bearer ${token}` } };
}

async function setup() {
  await sequelize.sync({ force: true });
  return {
    admin: await makeUser('admin@test.com', 'ADMIN'),
    staff: await makeUser('staff@test.com', 'STAFF'),
  };
}

module.exports = { setup, makeUser, sequelize };
