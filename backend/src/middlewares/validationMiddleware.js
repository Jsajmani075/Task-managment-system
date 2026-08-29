import AppError from "../utils/appError.js";
import { ERROR_CODES } from "../utils/error.constant.js";

export const requestValidationMiddleware = (schema) => {
  return (req, res, next) => {
    try {
      const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      if (!result.success) {
      throw new AppError(ERROR_CODES.REQUEST_INPUT_VALIDATION_ERROR)
      }
      req.validated = {
        body: result.data.body,
        query: result.data.query,
        params: result.data.params,
      };

      next();

    } catch (error) {
      next(error);
    }
  };
};