// default admin and one test staff user
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const [rows] = await queryInterface.sequelize.query('SELECT id FROM users LIMIT 1');
    if (rows.length) return; // already seeded

    if (!process.env.SEED_PASSWORD) throw new Error('SEED_PASSWORD is missing');
    const passwordHash = await bcrypt.hash(process.env.SEED_PASSWORD, 10);
    const user = (fullName, email, role, staffTitle) => ({
      full_name: fullName,
      email,
      password_hash: passwordHash,
      role,
      staff_title: staffTitle,
      created_at: new Date(),
    });

    await queryInterface.bulkInsert('users', [
      user('Admin', 'admin@marketflow.com', 'ADMIN', null),
      user('Test Designer', 'staff@marketflow.com', 'STAFF', 'DESIGNER'),
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
