import { describe, expect, it } from "vitest";

import type { PortfolioProfile } from "@internal/types";

import { createProfileStructuredData } from "./profile-structured-data";

const profile = {
  education: [],
  experiences: [],
  name: "Ada",
  skills: {},
  summary: "Builds engines",
  title: "Engineer",
} as unknown as PortfolioProfile;

describe("createProfileStructuredData", () => {
  it("presents a profile page about one person", () => {
    const [page, person] = createProfileStructuredData(profile, "https://studio.example/ada")[
      "@graph"
    ];
    expect(page).toMatchObject({
      "@type": "ProfilePage",
      mainEntity: { "@id": "https://studio.example/ada#person" },
      url: "https://studio.example/ada",
    });
    expect(person).toMatchObject({
      "@id": "https://studio.example/ada#person",
      "@type": "Person",
      name: "Ada",
      url: "https://studio.example/ada",
    });
  });
});
