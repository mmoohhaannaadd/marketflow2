// unit test: the database is mocked
const bcrypt = require('bcryptjs');
const User = require('../../src/models/User');
const { login } = require('../../src/controllers/authController');

const fakeUser = async (extra = {}) => ({
  id: 1,
  role: 'ADMIN',
  isActive: true,
  failedAttempts: 0,
  lockedUntil: null,
  passwordHash: await bcrypt.hash('right-pass', 4),
  save: jest.fn(),
  toSafeJSON: () => ({ id: 1 }),
  ...extra,
});

const request = (password) => ({ body: { email: 'a@b.com', password } });

afterEach(() => jest.restoreAllMocks());

test('correct password returns a token', async () => {
  jest.spyOn(User, 'findOne').mockResolvedValue(await fakeUser());
  const res = { json: jest.fn() };
  await login(request('right-pass'), res);
  expect(res.json.mock.calls[0][0].token).toBeDefined();
});

test('fifth wrong password locks the account', async () => {
  const user = await fakeUser({ failedAttempts: 4 });
  jest.spyOn(User, 'findOne').mockResolvedValue(user);
  await expect(login(request('bad'), {})).rejects.toMatchObject({ status: 401 });
  expect(user.lockedUntil).toBeInstanceOf(Date);
});

test('deactivated user cannot log in', async () => {
  jest.spyOn(User, 'findOne').mockResolvedValue(await fakeUser({ isActive: false }));
  await expect(login(request('right-pass'), {})).rejects.toMatchObject({ status: 401 });
});
