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

test('without an API key the chat returns a clear error', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const res = await request(app)
    .post(`/api/clients/${client.id}/ai/messages`)
    .set(users.staff.auth)
    .send({ content: 'Hi' });
  expect(res.status).toBe(503);
});
