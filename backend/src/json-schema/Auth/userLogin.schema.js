import { z } from "zod";
export const loginSchema = z.object({
  body: z.object({
    email: z
      .string()
      .email("Invalid email address")
      .transform((email) => email.toLowerCase()),
    password: z
      .string()
      .min(6, "Password is required")
  })
});