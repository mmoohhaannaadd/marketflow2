require('dotenv').config({ quiet: true });

module.exports = {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'marketflow',
    dialect: 'mysql',
    // MySQL 8 login needs the server's public key. Safe here: the database is on a private network
    dialectOptions: { allowPublicKeyRetrieval: true },
    logging: false,
  },
};
