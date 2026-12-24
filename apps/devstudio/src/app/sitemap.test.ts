import { describe, expect, it, vi } from "vitest";

import sitemap from "./sitemap";

vi.mock("@internal/lib/services/published-profile", () => ({
  listPublishedPortfolioLinks: async () => [],
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  listPageForgePublicPaths: async () => [],
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => false }));

describe("sitemap", () => {
  it("lists both home languages as alternates of each other", async () => {
    const [english, turkish] = await sitemap();
    const languages = { en: english?.url, tr: turkish?.url };
    expect(turkish?.url).toBe(new URL("/tr", english?.url).href);
    expect(english?.alternates?.languages).toEqual(languages);
    expect(turkish?.alternates?.languages).toEqual(languages);
  });
});
