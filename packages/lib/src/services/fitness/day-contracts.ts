import { z } from "zod";

const title = z.string().trim().min(1).max(200);
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const id = z.string().min(1).max(400);
const reminder = z.strictObject({
  enabled: z.boolean(),
  id,
  recurrence: z.enum(["daily", "weekdays", "weekends"]),
  time,
  title,
});
export const fitnessChange = z.discriminatedUnion("action", [
  z.strictObject({
    action: z.literal("workout"),
    reps: z.number().int().min(1).max(200),
    sets: z.number().int().min(1).max(20),
    time,
    title,
  }),
  z.strictObject({ action: z.literal("meal"), items: z.array(title).max(20), time, title }),
  z.strictObject({ action: z.literal("complete"), done: z.boolean(), id }),
  z.strictObject({
    action: z.literal("log"),
    id,
    kg: z.number().min(0).max(1500),
    reps: z.number().int().min(0).max(200),
  }),
  z.strictObject({
    action: z.literal("reminders"),
    enabled: z.boolean(),
    reminders: z.array(reminder).max(50),
  }),
]);
export type FitnessChange = z.infer<typeof fitnessChange>;
export type Reminder = z.infer<typeof reminder>;
export type Activity = {
  id: string;
  title: string;
  time: string;
  completed: boolean;
  kind: "meal" | "workout";
  items: { id: string; title: string; checked: boolean }[];
  sets: {
    id: string;
    exercise: string;
    target: number;
    reps: number | null;
    kg: number | null;
    done: boolean;
  }[];
};
export type Day = {
  date: string;
  timezone: string;
  revision: number;
  activities: Activity[];
  enabled: boolean;
  reminders: Reminder[];
  notices: { id: string; title: string; time: string }[];
};
