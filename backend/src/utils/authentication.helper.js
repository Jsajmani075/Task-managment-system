import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { TOKEN_TYPE } from "./public.constant.js";
import { ENV } from "../config/app.config.js";
import { ERROR_CODES } from "./error.constant.js";
import { setCache } from "./redis.js";


export const comparePassword = async (password, userPassword) => {
  if (!password || !userPassword) return false;
  const decodePassword = Buffer.from(password, 'base64').toString('ascii')
  return await bcrypt.compare(decodePassword, userPassword);
};

export const encryptPassword = async (password) => {
  if (!password) return null;
  const saltRounds = 10;
  const decodePassword = Buffer.from(password, 'base64').toString('ascii')
  return await bcrypt.hash(decodePassword, saltRounds);
};

export const createAccessToken = async (user, tokenType = TOKEN_TYPE.LOGIN) => {
  try {
    const payload = {
      userId: user.id,
      userRole: user.role,
      tokenType,
    };
    const accessToken = jwt.sign(payload, ENV.JWT_LOGIN_SECRET, {
      expiresIn: ENV.JWT_LOGIN_EXPIRY,
    });
    await setCache(`${user.id}:ACCESS_TOKEN`, accessToken, 3600);
    return accessToken
    
  } catch (error) {
    throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR);
  }
};
