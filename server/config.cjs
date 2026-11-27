'use strict';

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const isSsl = Boolean(
  (process.env.DATABASE_URL &&
    (process.env.DATABASE_URL.includes('sslmode=require') ||
      process.env.DATABASE_URL.includes('neon.tech'))) ||
    (process.env.DB_HOST && process.env.DB_HOST.includes('neon.tech'))
);

const dialectOptions = isSsl
  ? {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    }
  : {};

module.exports = {
  development: {
    use_env_variable: 'DATABASE_URL',
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    dialectOptions,
  },
  production: {
    use_env_variable: 'DATABASE_URL',
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    dialectOptions,
  },
};
