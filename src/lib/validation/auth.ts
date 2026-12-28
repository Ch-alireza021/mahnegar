import { z } from "zod";
import { CALENDARS, LOCALES } from "@/types/domain";

export const registerSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  password: z.string().min(8),
  locale: z.enum(LOCALES).default("fa"),
  calendar: z.enum(CALENDARS).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});
