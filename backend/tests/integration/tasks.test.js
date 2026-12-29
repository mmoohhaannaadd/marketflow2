const request = require('supertest');
const app = require('../../src/app');
const Client = require('../../src/models/Client');
const { setup, sequelize } = require('../helpers');

let users, client;
beforeAll(async () => {
  users = await setup();
  client = await Client.create({ companyName: 'Coffee House' });
});
afterAll(() => sequelize.close());

test('admin creates a task and the assignee starts it', async () => {
  const task = await request(app).post('/api/tasks').set(users.admin.auth).send({
    clientId: client.id,
    assigneeId: users.staff.user.id,
    title: 'Reel',
    taskType: 'VIDEO',
    deadline: '2099-01-01',
  });
  expect(task.body.status).toBe('TODO');

  const url = `/api/tasks/${task.body.id}/start`;
  const started = await request(app).post(url).set(users.staff.auth);
  expect(started.body.status).toBe('IN_PROGRESS');

  const again = await request(app).post(url).set(users.staff.auth);
  expect(again.status).toBe(409);
});
