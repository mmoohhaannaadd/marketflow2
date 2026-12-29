const request = require('supertest');
const app = require('../../src/app');
const Client = require('../../src/models/Client');
const Task = require('../../src/models/Task');
const { setup, makeUser, sequelize } = require('../helpers');

let users, other, task;
beforeAll(async () => {
  users = await setup();
  other = await makeUser('other@test.com', 'STAFF');
  const client = await Client.create({ companyName: 'Coffee House' });
  task = await Task.create({
    clientId: client.id,
    assigneeId: users.staff.user.id,
    createdBy: users.admin.user.id,
    title: 'Post',
    taskType: 'POST',
    deadline: '2099-01-01',
  });
});
afterAll(() => sequelize.close());

test('staff see only their own tasks', async () => {
  expect((await request(app).get('/api/tasks/mine').set(users.staff.auth)).body).toHaveLength(1);
  expect((await request(app).get('/api/tasks').set(other.auth)).body).toHaveLength(0);
  expect((await request(app).get(`/api/tasks/${task.id}`).set(other.auth)).status).toBe(403);
});

test('add a comment', async () => {
  const url = `/api/tasks/${task.id}/comments`;
  await request(app).post(url).set(users.staff.auth).send({ body: 'Started' });
  expect((await request(app).get(url).set(users.staff.auth)).body).toHaveLength(1);
});
