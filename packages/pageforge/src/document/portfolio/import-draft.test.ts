import { describe, expect, it } from "vitest";

import { profile } from "@internal/types";

import { importPortfolioDraft } from "./import-draft";

describe("Portfolio draft import", () => {
  it("imports only selected eligible portfolio content", () => {
    const source = {
      ...profile,
      about: ["A private introduction"],
      cvUrl: "https://example.test/private-cv",
      email: "never-copy@example.test",
      name: "Fictional Owner",
      projects: [
        {
          company: "",
          description: "Hidden project body",
          experienceId: null,
          id: "private",
          name: "Hidden project",
          public: false,
          skills: [],
          sourceUrl: null,
          url: null,
        },
      ],
      reviews: [{ body: "Internal review" }],
      summary: "My temporary summary",
    };
    const serialized = JSON.stringify(importPortfolioDraft(source, ["name", "intro", "projects"]));
    expect(serialized).toContain("Fictional Owner");
    expect(serialized).toContain("A private introduction");
    for (const value of [source.email, "Hidden project body", source.cvUrl, "Internal review"])
      expect(serialized).not.toContain(value);
    expect(JSON.stringify(importPortfolioDraft(source, ["name"]))).not.toContain(source.summary);
  });
});
