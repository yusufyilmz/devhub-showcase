import type { PortfolioProfile } from "@internal/types";
import type { CvExtraction } from "@internal/types/cv";

export const cvImportGroups = [
  "personal",
  "experiences",
  "education",
  "projects",
  "skills",
  "languages",
  "about",
] as const;
export type CvImportGroup = (typeof cvImportGroups)[number];
export function cvDate(value: string | null) {
  if (!value) return "";
  return value.length === 4 ? `${value}-01-01` : value.length === 7 ? `${value}-01` : value;
}
/** Candidate only: no storage, sharing, ownership or layout mutations. */
export function createCvDraft(base: PortfolioProfile, result: CvExtraction): PortfolioProfile {
  const personal = Object.fromEntries(
    [
      "name",
      "title",
      "summary",
      "email",
      "phone",
      "location",
      "website",
      "github",
      "linkedin",
    ].flatMap((key) => {
      const value = result[key as keyof CvExtraction];
      return typeof value === "string" && value.trim() ? [[key, value]] : [];
    }),
  );
  return {
    ...base,
    ...personal,
    about: result.about,
    education: result.education.map((item) => ({
      degree: item.degree ?? "",
      end: cvDate(item.end),
      field: item.field ?? "",
      id: crypto.randomUUID(),
      institution: item.institution ?? "",
      start: cvDate(item.start),
      url: item.url ?? "",
    })),
    experiences: result.experiences.map((item) => ({
      achievements: item.achievements,
      company: item.company ?? "",
      companyUrl: item.companyUrl ?? "",
      end: item.ongoing ? null : cvDate(item.end),
      id: crypto.randomUUID(),
      position: item.position ?? "",
      start: cvDate(item.start),
    })),
    languages: result.languages.map((item) => ({
      id: crypto.randomUUID(),
      language: item.language ?? "",
      proficiency: item.proficiency ?? "",
    })),
    projects: result.projects.map((item) => ({
      ...item,
      company: item.company ?? "Personal",
      description: item.description ?? "",
      experienceId: null,
      id: crypto.randomUUID(),
      name: item.name ?? "",
      public: false,
    })),
    skills: Object.fromEntries(
      result.skills
        .filter(({ group }) => !["__proto__", "prototype", "constructor"].includes(group))
        .map(({ group, items }) => [group, items]),
    ),
  };
}
/** Reviewed CV drafts */
export function applyCvDraft(
  base: PortfolioProfile,
  candidate: PortfolioProfile,
  selected: CvImportGroup[],
): PortfolioProfile {
  const next = { ...base };
  if (selected.includes("personal")) {
    for (const key of [
      "name",
      "title",
      "summary",
      "email",
      "phone",
      "location",
      "website",
      "github",
      "linkedin",
    ] as const)
      next[key] = candidate[key];
  }
  for (const key of cvImportGroups) {
    if (key !== "personal" && selected.includes(key))
      Object.assign(next, { [key]: candidate[key] });
  }
  if (selected.includes("experiences")) {
    const ids = new Set(next.experiences.map(({ id }) => id));
    next.projects = next.projects.map((project) =>
      project.experienceId && !ids.has(project.experienceId)
        ? { ...project, experienceId: null }
        : project,
    );
  }
  return next;
}
export function cvReviewNotes(result: CvExtraction) {
  const notes = [...result.warnings];
  if (
    [...result.experiences, ...result.education].some((item) =>
      [item.start, item.end].some((date) => date && date.length < 10),
    )
  )
    notes.push(
      "Partial dates use the first day of the given month or year. Review them before saving.",
    );
  notes.push(
    "Missing details stay blank or retain your current personal details. Complete required fields before saving. Imported projects start hidden from the public projects section.",
  );
  return notes;
}
