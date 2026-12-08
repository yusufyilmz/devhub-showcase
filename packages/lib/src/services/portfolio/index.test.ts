import { describe, expect, it } from "vitest";

import { profile } from "@shared/types";

import { getPortfolioResources } from "./index";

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
});
