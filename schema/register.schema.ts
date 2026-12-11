import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),

  phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits, e.g. 99112233."),
});

export type UserInput = z.infer<typeof userSchema>;
