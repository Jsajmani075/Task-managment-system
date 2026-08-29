import express from 'express'
import {authRouter} from './auth.routes.js'
import {taskRouter}  from './task.routes.js'
export const router=express.Router()

router.use('/tasks',taskRouter)
router.use('/auth',authRouter)