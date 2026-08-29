import express from 'express'
import { authController } from '../controllers/authController.js'
import { registerSchema } from '../json-schema/Auth/userRegister.schema.js'
import { loginSchema } from '../json-schema/Auth/userLogin.schema.js'
import { requestValidationMiddleware } from '../middlewares/validationMiddleware.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

export const authRouter=express.Router()

authRouter.route('/register').post(requestValidationMiddleware(registerSchema),authController.userRegister)
authRouter.route('/login').post(requestValidationMiddleware(loginSchema),authController.userLogin)
authRouter.route('/logout').post(authMiddleware,authController.userLogout)