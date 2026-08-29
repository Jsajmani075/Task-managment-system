import { ENV } from "../config/app.config.js";
import { AuthHandler } from "../handlers/authHandler.js";

export const authController = {
  userRegister: async (req, res, next) => {
    try {
      const result = await AuthHandler.userRegister(req.body);
      res.status(201).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }
  },

  userLogin: async (req, res, next) => {
    try {
      const result = await AuthHandler.userLogin(req.body);
      res.cookie("accessToken", result.accessToken, {
        httpOnly: true,
        secure: ENV.NODE_ENV === "production",
        // secure: false,
        sameSite: "none",
        maxAge: 60 * 60 * 1000
      });
      res.status(200).json({
        success: true,
        message: result.message,
        data: result.data,
      });
    } catch (err) {
      next(err);
    }


  },

  userLogout: async (req, res, next) => {
    try {
      const result = await AuthHandler.userLogout({
        userId: req.user.id,
      });

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }

  }
};
