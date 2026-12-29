// integration test: real API requests against a test database in memory
const bcrypt = require('bcryptjs');
const request = require('supertest');
const app = require('../../src/app');
const User = require('../../src/models/User');
const sequelize = require('../../src/config/database').getInstance();

beforeAll(async () => {
  await sequelize.sync({ force: true });
  await User.create({
    fullName: 'Admin',
    email: 'admin@test.com',
    passwordHash: await bcrypt.hash('secret123', 4),
    role: 'ADMIN',
  });
});

afterAll(() => sequelize.close());

test('login then read /me', async () => {
  const login = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admin@test.com', password: 'secret123' });
  expect(login.status).toBe(200);

  const me = await request(app)
    .get('/api/auth/me')
    .set('Authorization', `Bearer ${login.body.token}`);
  expect(me.body.email).toBe('admin@test.com');
  expect(me.body.passwordHash).toBeUndefined();
});

test('no token gives 401', async () => {
  const res = await request(app).get('/api/auth/me');
  expect(res.status).toBe(401);
});

test('missing password gives 400', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'admin@test.com' });
  expect(res.status).toBe(400);
});
