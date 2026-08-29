import dotenv from 'dotenv'
dotenv.config();
export const ENV = {
  PORT: process.env.PORT || 8080,
  JWT_LOGIN_SECRET: process.env.JWT_LOGIN_SECRET,
  JWT_LOGIN_EXPIRY: process.env.JWT_LOGIN_EXPIRY,
  ALLOWED_ORIGIN: process.env.ALLOWED_ORIGIN,
  DATABASE_URL: process.env.DATABASE_URL,
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
  SEED_USER_PASSWORD:process.env.SEED_USER_PASSWORD,
  NODE_ENV:process.env.NODE_ENV,
  REDIS_URL:process.env.REDIS_URL
}