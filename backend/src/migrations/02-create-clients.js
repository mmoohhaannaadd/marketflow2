module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('clients', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      company_name: { type: Sequelize.STRING, allowNull: false },
      industry: Sequelize.STRING,
      contact_name: Sequelize.STRING,
      contact_phone: Sequelize.STRING,
      content_plan: Sequelize.TEXT,
      is_archived: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_by: { type: Sequelize.INTEGER, references: { model: 'users', key: 'id' } },
      created_at: { type: Sequelize.DATE, allowNull: false },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('clients');
  },
};
