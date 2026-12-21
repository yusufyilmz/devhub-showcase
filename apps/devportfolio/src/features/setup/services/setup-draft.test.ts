import { describe, expect, it } from "vitest";

import { createEmptyProfile, profileSchema } from "@internal/types";

import { initialSetup, prepareDraft, readImport } from "./setup-draft";

describe("private portfolio setup", () => {
  const empty = createEmptyProfile({ email: "alex@example.test" });
  it("uses the chosen layout while keeping contact details off both public outputs", () => {
    const draft = initialSetup(empty, "designer");
    expect(draft.name).toBe("");
    expect(draft.title).toBe("");
    const ready = prepareDraft({ ...draft, name: "Alex Morgan", title: "Product designer" });
    expect(ready).toMatchObject({
      cvFields: { email: false, location: false },
      cvLayout: "editorial",
      portfolioType: "designer",
      summary: "Product designer",
      templateChosen: true,
      websiteFields: { email: false, location: false },
    });
    expect(profileSchema.safeParse(ready).success).toBe(true);
    expect(empty.templateChosen).toBe(false);
  });
  it("retains a returning owner's settings when finishing an unclaimed handle", () => {
    const profile = {
      ...empty,
      cvLayout: "compact" as const,
      location: "Athens",
      name: "Alex",
      portfolioType: "minimal" as const,
      summary: "Essays",
      templateChosen: true,
      title: "Writer",
      websiteFields: { email: true },
    };
    expect(prepareDraft(initialSetup(profile, "designer"))).toMatchObject(profile);
  });
  it("rejects malformed or oversized imports before offering a review", async () => {
    for (const text of ["{", "{}", "a".repeat(250001)]) {
      await expect(readImport(new File([text], "fake.json"))).rejects.toThrow();
    }
  });
  it("imports a candidate without adopting its sharing settings or private links", async () => {
    const original = {
      ...empty,
      cvUrl: "https://example.test/secret",
      name: "Ari",
      projects: [
        {
          company: "Studio",
          description: "A visual atlas",
          experienceId: null,
          id: "one",
          name: "Atlas",
          public: true,
          skills: [],
          sourceUrl: null,
          url: null,
        },
      ],
      publicationVisibility: "public",
      title: "Illustrator",
    };
    const candidate = await readImport(new File([JSON.stringify(original)], "portfolio.json"));
    expect(candidate.projects[0]?.public).toBe(false);
    expect(candidate.name).toBe("Ari");
  });
});
