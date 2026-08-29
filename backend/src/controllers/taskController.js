import { TaskHandler } from "../handlers/taskHandler.js";

export const taskController = {
  createTask: async (req, res, next) => {
    try {
      const result = await TaskHandler.createTask({
        ...req.validated.body,
        userId: req.user.id
      });

      res.status(201).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }

  },

  getTasks: async (req, res, next) => {
    try {
      const result = await TaskHandler.getAllTask({
        userId: req.user.id,...req.query
      });

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }

  },

  getTaskDetails: async (req, res, next) => {
    try {
      const result = await TaskHandler.getTaskDetails({
       ...req.validated.params,
        userId: req.user.id
      });

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }

  },

  updateTask: async (req, res, next) => {
    try {
      const result = await TaskHandler.updateTask({
        ...req.validated.body,
        ...req.validated.params,
        userId: req.user.id
      });
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }

  },

  deleteTask: async (req, res, next) => {
    try {
      await TaskHandler.deleteTask({
       ...req.validated.params,
        userId: req.user.id
      });

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
};
