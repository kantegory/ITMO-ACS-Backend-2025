import { env } from 'process';

export default {
  ENV: env.NODE_ENV || 'development',
  HOST: env.APP_HOST || 'localhost',
  PORT: env.APP_PORT ? parseInt(env.APP_PORT) : 8000,
  PROTOCOL: env.APP_PROTOCOL || 'http',

  DB_HOST: env.DB_HOST || 'localhost',
  DB_PORT: env.DB_PORT ? parseInt(env.DB_PORT) : 5434,
  DB_USER: env.DB_USER || 'postgres',
  DB_PASSWORD: env.DB_PASSWORD || 'postgres',
  DB_NAME: env.DB_NAME || 'lab1_db',

  API_PREFIX: env.API_PREFIX || '/api'
} as const;
