import jwt from "jsonwebtoken";
import { ERROR_CODES } from "../utils/error.constant.js";
import { ENV } from "../config/app.config.js";
import { TOKEN_TYPE } from "../utils/public.constant.js";
import { getCache } from "../utils/redis.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authCookie = req.cookies.accessToken;

    if (!authCookie) {
      throw ERROR_CODES.UNAUTHORIZED;
    }
    const accessToken = authCookie;
    const decodedToken = jwt.verify(
      accessToken,
      ENV.JWT_LOGIN_SECRET
    );
    if (decodedToken.tokenType !== TOKEN_TYPE.LOGIN) throw (ERROR_CODES.INVALID_TOKEN)

    const token = await getCache(`${decodedToken.userId}:ACCESS_TOKEN`)
    if (token !== accessToken) throw(ERROR_CODES.INVALID_TOKEN)

    req.user = {
      id: decodedToken.userId,
      email: decodedToken.email,
      role: decodedToken.userRole
    };
    req.accessToken = accessToken;
    next();

  } catch (error) {
    next(error);
  }
};
