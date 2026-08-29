export const ERROR_CODES = {
  BAD_REQUEST: {
    statusCode: 400,
    message: "Bad request"
  },

  UNAUTHORIZED: {
    statusCode: 401,
    message: "Authentication required"
  },

  INVALID_TOKEN: {
    statusCode: 401,
    message: "Invalid or expired access token"
  },

  WRONG_PASSWORD: {
    statusCode: 401,
    message: "Incorrect password"
  },

  USER_INACTIVE: {
    statusCode: 403,
    message: "Your account is inactive. Please contact support."
  },

  FORBIDDEN: {
    statusCode: 403,
    message: "You are not authorized to perform this action"
  },

  USER_NOT_FOUND: {
    statusCode: 404,
    message: "User not found"
  },

  TASK_NOT_FOUND: {
    statusCode: 404,
    message: "Task not found"
  },

  USER_ALREADY_EXISTS: {
    statusCode: 409,
    message: "User already exists with this email"
  },

  INTERNAL_SERVER_ERROR: {
    statusCode: 500,
    message: "Internal server error"
  },
  REQUEST_INPUT_VALIDATION_ERROR:{
     statusCode: 400,
    message: "Please check the request data"
  }
};
