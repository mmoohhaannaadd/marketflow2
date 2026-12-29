const app = require('./app');
const { port, jwtSecret } = require('./config/env');
const sequelize = require('./config/database').getInstance();

async function start() {
  if (!jwtSecret) throw new Error('JWT_SECRET is missing');
  await sequelize.authenticate();
  app.listen(port, () => console.log(`MarketFlow API on port ${port}`));
}

start().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
