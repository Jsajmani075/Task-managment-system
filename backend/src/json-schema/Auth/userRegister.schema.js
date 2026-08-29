import { z } from "zod";
export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50),
    email: z
      .string()
      .email("Invalid email address")
      .transform((email) => email.toLowerCase()),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(14,"password not greater than 14 characters ")
  })
});