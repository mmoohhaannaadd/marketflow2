const request = require('supertest');
const app = require('../../src/app');
const { setup, sequelize } = require('../helpers');

let users;
beforeAll(async () => (users = await setup()));
afterAll(() => sequelize.close());

test('admin creates, searches and archives a client', async () => {
  const { auth } = users.admin;
  const created = await request(app).post('/api/clients').set(auth).send({ companyName: 'Coffee House' });
  expect(created.status).toBe(201);

  const found = await request(app).get('/api/clients?search=Coff').set(auth);
  expect(found.body).toHaveLength(1);

  await request(app).patch(`/api/clients/${created.body.id}/archive`).set(auth);
  const after = await request(app).get('/api/clients').set(auth);
  expect(after.body).toHaveLength(0);
});

test('staff cannot create a client (403)', async () => {
  const res = await request(app).post('/api/clients').set(users.staff.auth).send({ companyName: 'X' });
  expect(res.status).toBe(403);
});
