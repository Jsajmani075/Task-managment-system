import { z } from "zod";
export const taskDetailsSchema = z.object({
  params: z.object({
    taskId: z
      .coerce
      .number()
      .int()
      .positive("Invalid task ID")
  }).strict()
});