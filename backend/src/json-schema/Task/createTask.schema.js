import { z } from "zod";
export const createTaskSchema = z.object({
  body: z.object({
    title: z
      .string()
      .trim()
      .min(3, "Title is required")
      .max(100),
    description: z
      .string()
      .trim()
      .max(1000).optional(),
    status: z
      .enum(["PENDING", "IN_PROGRESS", "COMPLETED"])
      .optional()
      .default("PENDING"),
    dueDate: z
      .string()
      .datetime({ message: "Invalid due date" })
      .optional(),
  }).strict()
});