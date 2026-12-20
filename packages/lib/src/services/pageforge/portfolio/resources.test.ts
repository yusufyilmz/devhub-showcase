import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  client: vi.fn(),
  referrals: vi.fn(),
  warn: vi.fn(),
}));
vi.mock("../../../repositories/pageforge/portfolio/referral", () => ({
  ReferralService: class {
    getAll = mocks.referrals;
  },
}));
vi.mock("../../../db/portfolio-access", () => ({ createPortfolioAccessServer: mocks.client }));

import { profile } from "@internal/types";
import type { Logger } from "@internal/utils/logger";

import { createPortfolioResourceLoader } from "./resources";

const loadPageResources = createPortfolioResourceLoader({
  configured: () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
  getPublishedProfile: async () => ({ profile, revision: 1, updatedAt: "" }),
  logger: { warn: mocks.warn } as unknown as Logger,
  portfolioAccessConfiguration: () => ({ secret: undefined, url: undefined }),
});

describe("PortfolioLoader", () => {
  afterEach(() => {
    vi.resetAllMocks();
    vi.unstubAllEnvs();
  });
  it("serves current CV content without requiring external services", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    expect((await loadPageResources()).experiences[0]?.company.name).toBe("dLocal");
    expect(mocks.client).not.toHaveBeenCalled();
  });
  it("does not resurrect deleted projects from the older database tables", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://test.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-secret");
    mocks.client.mockReturnValue({ client: {} });
    mocks.referrals.mockResolvedValue([]);
    const result = await loadPageResources();
    expect(result.projects.map((item) => item.id)).toEqual(["fitness-os", "devhub"]);
    expect(mocks.referrals).toHaveBeenCalled();
  });
  it("keeps the portfolio usable when a configured backend fails", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://test.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-secret");
    mocks.client.mockReturnValue({ client: {} });
    mocks.referrals.mockRejectedValue(new Error("unavailable"));

    const result = await loadPageResources();
    expect(result.experiences[0]?.company.name).toBe("dLocal");
    expect(result.referrals).toEqual([]);
    expect(result.projects).toHaveLength(2);
  });
});
