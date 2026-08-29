import Redis from 'ioredis'
import { ENV } from '../config/app.config.js'

const client = new Redis(ENV.REDIS_URL)

export const getCache = async (key) => {
  const data = await client.get(key);
  return data || '{}'; 
}

export const deleteCache = async (key) => {
  await client.del(key)
}

export const setCache = async (key, value, expirationInSeconds = null) => {
  if (expirationInSeconds) {
    await client.set(key, value, 'EX', expirationInSeconds)
  } else {
    await client.set(key, value)
  }
}
