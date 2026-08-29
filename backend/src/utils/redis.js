import Redis from 'ioredis'
import { ENV } from '../config/app.config.js'

const connectionOptions = {
  host: ENV.REDIS_HOST,
  port: ENV.REDIS_PORT,
}

const client = new Redis(connectionOptions)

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
