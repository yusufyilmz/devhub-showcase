import { z } from "zod";

function shiftDate(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const taskDraftSchema = z.strictObject({
  completed: z.boolean(),
  date: z.iso.date(),
  description: z.string().trim().max(2000),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
    .nullable(),
  title: z.string().trim().min(1).max(160),
});

export const calendarRangeSchema = z
  .strictObject({
    from: z.iso.date(),
    timeZone: z
      .string()
      .min(1)
      .max(100)
      .refine((timeZone) => {
        try {
          new Intl.DateTimeFormat("en", { timeZone });
          return true;
        } catch {
          return false;
        }
      }),
    to: z.iso.date(),
  })
  .refine(({ from, to }) => from < to && to <= shiftDate(from, 42));
