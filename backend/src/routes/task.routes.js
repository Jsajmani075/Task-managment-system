import express from 'express'
import { taskController } from '../controllers/taskController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { requestValidationMiddleware } from '../middlewares/validationMiddleware.js'
import { createTaskSchema } from '../json-schema/Task/createTask.schema.js'
import { deleteTaskSchema } from '../json-schema/Task/deleteTask.schema.js'
import { taskDetailsSchema } from '../json-schema/Task/getTaskDetails.schema.js'
import { updateTaskSchema } from '../json-schema/Task/updateTask.schema.js'
import { getAllTaskSchema } from '../json-schema/Task/getAllTask.schema.js'

export const taskRouter=express.Router()
taskRouter.route('/').post(authMiddleware,requestValidationMiddleware(createTaskSchema),taskController.createTask)
taskRouter.route('/:taskId').put(authMiddleware,requestValidationMiddleware(updateTaskSchema),taskController.updateTask)
taskRouter.route('/').get(authMiddleware,requestValidationMiddleware(getAllTaskSchema),taskController.getTasks)
taskRouter.route('/:taskId').get(authMiddleware,requestValidationMiddleware(taskDetailsSchema),taskController.getTaskDetails)
taskRouter.route('/:taskId').delete(authMiddleware,requestValidationMiddleware(deleteTaskSchema),taskController.deleteTask)