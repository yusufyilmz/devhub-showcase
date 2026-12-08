import { describe, expect, it } from "vitest";

import { validateProfile } from "../profile";
import demo from "../profile/demo-profile.json";
import { buildPublicPortfolioKnowledge } from "./index";

describe("PortfolioKnowledge", () => {
  it("excludes the demo profile's private marker from visitor context", () => {
    const profile = validateProfile(demo);
    expect(profile.templateChosen).toBe(true);
    expect(profile.projects.some((item) => !item.public)).toBe(true);
    const knowledge = buildPublicPortfolioKnowledge({
      id: "demo",
      isPublic: true,
      profile,
      revision: 2,
      updatedAt: "",
      username: "demo-owner",
    });
    expect(JSON.stringify(knowledge)).not.toContain("PRIVATE_DEMO_MARKER");
    expect(profile.name).toBe("Alex Morgan");
  });
});
