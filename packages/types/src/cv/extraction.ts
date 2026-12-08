import { z } from "zod";

const text = (max = 200) => z.string().trim().max(max);
const nullableText = (max = 200) => text(max).nullable();
// URI is not an OpenAI structured-output format; use a supported pattern,
// with full URL validation again after generation.
const url = z
  .string()
  .max(2048)
  .regex(/^https?:\/\/\S+$/)
  .refine((value) => URL.canParse(value))
  .nullable();
const date = z
  .string()
  .regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/)
  .nullable();
export const cvExtractionSchema = z.strictObject({
  about: z.array(text(6000)).max(30),
  education: z
    .array(
      z.strictObject({
        degree: nullableText(),
        end: date,
        field: nullableText(),
        institution: nullableText(),
        start: date,
        url,
      }),
    )
    .max(30),
  email: z.email().nullable(),
  experiences: z
    .array(
      z.strictObject({
        achievements: z.array(text(3000)).max(50),
        company: nullableText(),
        companyUrl: url,
        end: date,
        ongoing: z.boolean(),
        position: nullableText(),
        start: date,
      }),
    )
    .max(60),
  github: url,
  isCv: z.boolean(),
  languages: z
    .array(z.strictObject({ language: nullableText(100), proficiency: nullableText(100) }))
    .max(30),
  linkedin: url,
  location: nullableText(),
  name: nullableText(),
  phone: nullableText(80),
  projects: z
    .array(
      z.strictObject({
        company: nullableText(),
        description: nullableText(5000),
        name: nullableText(),
        skills: z.array(text(100)).max(60),
        sourceUrl: url,
        url,
      }),
    )
    .max(100),
  skills: z
    .array(z.strictObject({ group: text(80).min(1), items: z.array(text(100).min(1)).max(100) }))
    .max(30),
  summary: nullableText(3000),
  title: nullableText(),
  warnings: z.array(text(500)).max(30),
  website: url,
});
export type CvExtraction = z.infer<typeof cvExtractionSchema>;
