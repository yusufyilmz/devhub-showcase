import { describe, expect, it } from "vitest";

import { profile } from "@internal/types";

import { getPortfolioResources } from "./resources";

describe("getPortfolioResources", () => {
  it("preserves a public project cover when adapting the profile for engineer cards", () => {
    const result = getPortfolioResources({
      ...profile,
      projects: [
        { ...profile.projects[0]!, coverImage: "/examples/atlas-interface.svg", public: true },
      ],
    });
    expect(result.projects[0]?.imageUrl).toBe("/examples/atlas-interface.svg");
  });
  it("shows the current dLocal role first and preserves career chronology", () => {
    const resources = getPortfolioResources();
    expect(resources.experiences[0]).toMatchObject({
      finishedAt: null,
      role: "Software Engineer III (Frontend-focused Full Stack)",
      startedAt: "2024-12-01",
    });
    expect(resources.experiences.map((item) => item.company.name)).toEqual([
      "dLocal",
      "Toptal",
      "Scopely",
      "Marfeel",
      "Turkcell Global Bilgi",
      "SESTEK",
    ]);
    expect(resources.experiences.map((item) => item.startedAt)).toEqual(
      [...resources.experiences.map((item) => item.startedAt)].sort().reverse(),
    );
  });
  it("places personal projects in the public showcase and professional work inside its employer", () => {
    const resources = getPortfolioResources();
    expect(resources.projects.map((item) => item.link)).toEqual([
      "https://my-fitness-app.vercel.app",
      "https://yusufdevhub.vercel.app",
    ]);
    expect(resources.experiences[0]?.projects.map((item) => item.id)).toContain(
      "bank-movements-classifier",
    );
    expect(
      resources.experiences.find((item) => item.id === "toptal")?.projects.map((item) => item.id),
    ).toContain("assets-generator");
  });
  it("does not invent education GPAs missing from the supplied CV", () => {
    expect(getPortfolioResources().educations.every((item) => item.gpa === null)).toBe(true);
  });
});
