const request = require('supertest');
const app = require('../../src/app');
const Client = require('../../src/models/Client');
const Task = require('../../src/models/Task');
const TaskStatusHistory = require('../../src/models/TaskStatusHistory');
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

const newTask = () =>
  Task.create({
    clientId: client.id,
    assigneeId: users.staff.user.id,
    createdBy: users.admin.user.id,
    title: 'Post',
    taskType: 'POST',
    deadline: '2099-01-01',
  });

test('two requests that read the same task can start it only once', async () => {
  const first = await newTask();
  const second = await Task.findByPk(first.id);
  await first.changeStatus('start', users.staff.user.id);
  await expect(second.changeStatus('start', users.staff.user.id)).rejects.toMatchObject({ status: 409 });
  expect(await TaskStatusHistory.count({ where: { taskId: first.id } })).toBe(1);
});

test('if the history is not saved, the status does not change', async () => {
  const task = await newTask();
  const spy = jest.spyOn(TaskStatusHistory, 'create').mockRejectedValueOnce(new Error('db error'));
  await expect(task.changeStatus('start', users.staff.user.id)).rejects.toThrow('db error');
  spy.mockRestore();
  expect((await Task.findByPk(task.id)).status).toBe('TODO');
});
