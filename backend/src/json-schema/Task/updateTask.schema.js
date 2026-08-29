import { z } from "zod";

export const updateTaskSchema = z.object({
  params: z.object({
    taskId: z
      .coerce
      .number()
      .int()
      .positive("Invalid task ID")
  }).strict(),
  body: z.object({
    title: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .optional(),
    description: z
      .string()
      .trim()
      .max(1000)
      .optional(),
    status: z
      .enum(["PENDING", "IN_PROGRESS", "COMPLETED"])
      .optional()
      .default("PENDING"),
    dueDate: z
      .string()
      .datetime({ message: "Invalid due date" })
      .optional(),
  }).strict()
})