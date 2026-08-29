import { z } from "zod";
export const getAllTaskSchema = z.object({
  query: z.object({
    title: z
      .string()
      .trim()
      .min(1)
      .max(200)
      .optional(),
    status: z
      .enum(["PENDING", "IN_PROGRESS", "COMPLETED"])
      .optional(),
    pageNo: z.coerce
      .number()
      .int()
      .positive("Invalid Page NO").optional(),
    limit: z.coerce
      .number()
      .int()
      .positive("Invalid Page NO").optional()
  }).strict(),
})