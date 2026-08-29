import { prisma } from "../config/prisma.js";
import { ApiHelper } from "../utils/api.utils.js";
import { ERROR_CODES } from "../utils/error.constant.js";
import { TASK_CONSTANTS } from "../utils/public.constant.js";

export const TaskHandler = {

  async createTask(args) {
    const { title, description, status = TASK_CONSTANTS.PENDING, dueDate, userId } = args;
    const task = await prisma.task.create({
      data: {
        title,
        description,
        status,
        dueDate,
        userId
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        dueDate: true,
        userId: true,
      }
    });
    return {
      message: "Task created successfully",
      task
    };
  },


  async updateTask(args) {
    const { title, description, status, dueDate, taskId, userId } = args;
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      },
      select: {
        id: true,
        userId: true
      }
    });

    if (!task) {
      throw new AppErro(ERROR_CODES.TASK_NOT_FOUND);
    }
    const updatedTask = await prisma.task.update({
      where: {
        id: taskId
      },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
        ...(dueDate !== undefined && { dueDate })
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        dueDate: true,
      }
    });

    return {
      message: "Task updated successfully"
    };
  },


  async deleteTask(args) {
    const { taskId, userId } = args;
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      },
      select: {
        id: true
      }
    });

    if (!task) {
      throw new AppError(ERROR_CODES.TASK_NOT_FOUND);
    }
    await prisma.task.delete({
      where: {
        id: taskId
      }
    });
  },
  
  async getAllTask(args) {
    const { userId, pageNo, limit, title, status } = args;
    const { pageNumber, Limit, offset } =ApiHelper.getPagination(pageNo, limit);

    const where = {
      userId,
      ...(title && {
        title: {
          contains: title,
          mode: "insensitive"
        }
      }),
      ...(status && {status})
    };
  
    const [tasks, totalCount] = await Promise.all([
      prisma.task.findMany({
        where,
        select: {
          id: true,
          title: true,
          description: true,
          status: true,
          dueDate: true,
          createdAt: true
        },
        orderBy: {
          createdAt: "desc"
        },
        skip: offset,
        take: Limit
      }),
      prisma.task.count({
        where
      })
    ]);
    return {
      tasks,
      totalCount,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalCount / Limit)
    };
  },
  async getTaskDetails(args) {
    const { userId, taskId } = args;
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        dueDate: true,
        createdAt: true
      }
    });
    return {
      task
    };
  }

}