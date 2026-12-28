import { z } from "zod";
import { FLOW_LEVELS, MOODS, PERIOD_STATUSES, SYMPTOMS } from "@/types/domain";

export const dailyLogSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  periodStatus: z.enum(PERIOD_STATUSES),
  flow: z.enum(FLOW_LEVELS).nullable(),
  symptoms: z.array(z.enum(SYMPTOMS)),
  mood: z.enum(MOODS).nullable(),
  notes: z.string().max(500).nullable(),
});
