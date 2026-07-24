import { z } from "zod";

export const earlyAccessSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  firm: z
    .string()
    .trim()
    .max(120, "That firm name is a little long")
    .optional()
    .or(z.literal("")),
});

export type EarlyAccessInput = z.infer<typeof earlyAccessSchema>;

export const inviteSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Work email is required")
    .email("Enter a valid work email"),
  code: z
    .string()
    .trim()
    .min(1, "Enter your invite code")
    .max(64, "That code is too long"),
});

export type InviteInput = z.infer<typeof inviteSchema>;
