const request = require('supertest');
const app = require('../../src/app');
const Client = require('../../src/models/Client');
const Task = require('../../src/models/Task');
const { setup, sequelize } = require('../helpers');

let users, task;
beforeAll(async () => {
  users = await setup();
  const client = await Client.create({ companyName: 'Coffee House' });
  task = await Task.create({
    clientId: client.id,
    assigneeId: users.staff.user.id,
    createdBy: users.admin.user.id,
    title: 'Post',
    taskType: 'POST',
    deadline: '2099-01-01',
    status: 'IN_PROGRESS',
  });
});
afterAll(() => sequelize.close());

const post = (action, who, body) =>
  request(app).post(`/api/tasks/${task.id}/${action}`).set(users[who].auth).send(body);

test('submit, reject with note, submit again, approve', async () => {
  const deliverableUrl = 'https://example.com/work';
  expect((await post('submit', 'staff', { deliverableUrl })).body.status).toBe('IN_REVIEW');
  expect((await post('reject', 'admin', {})).status).toBe(400);
  expect((await post('reject', 'admin', { note: 'Change color' })).body.status).toBe('IN_PROGRESS');
  await post('submit', 'staff', { deliverableUrl });
  expect((await post('approve', 'staff')).status).toBe(403);
  expect((await post('approve', 'admin')).body.status).toBe('DONE');
});

test('cannot deactivate staff with open tasks', async () => {
  await task.update({ status: 'TODO' });
  const res = await request(app)
    .patch(`/api/users/${users.staff.user.id}/deactivate`)
    .set(users.admin.auth);
  expect(res.status).toBe(409);
});
