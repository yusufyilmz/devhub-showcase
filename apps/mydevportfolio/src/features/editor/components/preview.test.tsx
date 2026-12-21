// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { createEmptyProfile, type PortfolioProfile, projectPublicProfile } from "@internal/types";

import { previewWebsite } from "./preview";

describe("portable website view", () => {
  const legacy: PortfolioProfile = {
    ...createEmptyProfile({ email: "hidden@example.test" }),
    about: ["Bio block"],
    appearance: { accent: "violet", defaultTheme: "light", theme: "paper" },
    cvFields: { email: true },
    name: "Alex Linden",
    portfolioType: "designer",
    projects: ["Visible project", "Hidden project"].map((name, index) => ({
      company: "Atlas",
      description: "A project",
      experienceId: null,
      id: String(index),
      name,
      public: index === 0,
      skills: [],
      sourceUrl: null,
      url: null,
    })),
    sectionOrder: ["projects", "about", "experience", "skills", "education", "languages"],
    summary: "Sample headline",
    title: "Designer",
    websiteFields: { email: false },
  };
  it("matches the shared published layout in a legacy document without disclosing private work", () => {
    const preview = renderToStaticMarkup(previewWebsite(legacy, "alex-demo", false));
    const published = renderToStaticMarkup(
      <PortfolioLayout profile={projectPublicProfile(legacy, "website")} username="alex-demo" />,
    );
    expect(preview).toEqual(published);
    expect(preview).toContain("Visible project");
    expect(preview).not.toContain("Hidden project");
    expect(preview).not.toContain("hidden@example.test");
    expect(preview.indexOf("Visible project")).toBeLessThan(preview.indexOf("Bio block"));
  });
  it("applies the same projection before converting engineer resources", () => {
    const preview = renderToStaticMarkup(
      previewWebsite({ ...legacy, portfolioType: "engineer" }, "alex-demo", false),
    );
    expect(preview).toContain("Visible project");
    expect(preview).not.toContain("Hidden project");
    expect(preview).not.toContain("hidden@example.test");
  });
});
