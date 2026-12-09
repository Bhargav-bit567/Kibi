const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

module.exports = {
  PORT: Number(process.env.PORT || 4000),
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-change-me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  DATA_FILE: process.env.DATA_FILE || path.join(__dirname, '..', '..', 'data', 'db.json'),
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*'
};
