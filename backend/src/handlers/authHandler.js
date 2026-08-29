import { prisma } from "../config/prisma.js";
import AppError from "../utils/appError.js";
import { comparePassword, createAccessToken, encryptPassword } from "../utils/authentication.helper.js";
import { ERROR_CODES } from "../utils/error.constant.js";
import { deleteCache } from "../utils/redis.js";

export const AuthHandler = {
  async userRegister(args) {
    const { name, email, password } = args;
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });
    if (existingUser) {
      throw new AppError(ERROR_CODES.USER_ALREADY_EXISTS);
    }
    const hashedPassword = await encryptPassword(password)
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      },
      select: {
      id: true,
      name: true,
      email: true,
      }
    });
    return {
      message: "User created successfully",
      user
    };
  },

  async userLogin(args) {
    const { email, password } = args;
    const user = await prisma.user.findUnique({
      where: {
        email
      },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        role: true,
        isActive: true
      }
    });

    if (!user) {
      throw new AppError(ERROR_CODES.USER_NOT_FOUND);
    }

    if (!user.isActive) {
      throw new AppError(ERROR_CODES.USER_INACTIVE);
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new AppError(ERROR_CODES.WRONG_PASSWORD);
    }

    const accessToken = await createAccessToken({
      id: user.id,
      email: user.email,
      role: user.role
    });
    const {
      password: _password,
      role: _role,
      isActive: _isActive,
      ...safeUser
    } = user;
    return {
      message: "User logged in successfully",
      accessToken,
      data: safeUser,
    };
  },

  async userLogout(args) {
    const { userId } = args;
    await deleteCache(`${userId}:ACCESS_TOKEN`)
    return {
      message: "User logged out successfully"
    };
  }

}