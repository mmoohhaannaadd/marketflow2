module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };
    const fk = (table) => ({
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: table, key: 'id' },
    });
    const date = { type: Sequelize.DATE, allowNull: false };

    await queryInterface.createTable('tasks', {
      id,
      client_id: fk('clients'),
      assignee_id: fk('users'),
      created_by: fk('users'),
      title: { type: Sequelize.STRING, allowNull: false },
      description: Sequelize.TEXT,
      task_type: { type: Sequelize.ENUM('POST', 'VIDEO', 'PHOTO', 'CAPTION'), allowNull: false },
      status: {
        type: Sequelize.ENUM('TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'),
        allowNull: false,
        defaultValue: 'TODO',
      },
      deadline: { type: Sequelize.DATEONLY, allowNull: false },
      deliverable_url: Sequelize.STRING,
      published_at: Sequelize.DATE,
      created_at: date,
      updated_at: date,
    });
    await queryInterface.createTable('task_comments', {
      id,
      task_id: fk('tasks'),
      author_id: fk('users'),
      kind: { type: Sequelize.ENUM('NOTE', 'REVISION'), allowNull: false, defaultValue: 'NOTE' },
      body: { type: Sequelize.TEXT, allowNull: false },
      created_at: date,
    });
    await queryInterface.createTable('task_status_history', {
      id,
      task_id: fk('tasks'),
      changed_by: fk('users'),
      from_status: Sequelize.STRING,
      to_status: Sequelize.STRING,
      changed_at: date,
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('task_status_history');
    await queryInterface.dropTable('task_comments');
    await queryInterface.dropTable('tasks');
  },
};
