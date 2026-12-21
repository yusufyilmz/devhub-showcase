import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthAccessError } from "@mydevstudio/services/auth";

import { requirePageForgeBuilder } from "./builder-access";

const fixture = vi.hoisted(() => ({ drafts: vi.fn(), env: { PAGEFORGE_BUILDER: "false" } }));
vi.mock("@/env", () => ({ env: fixture.env }));
vi.mock("@internal/lib/services/pageforge-drafts", () => ({ getPageForgeDrafts: fixture.drafts }));

describe("PageForge builder preview access", () => {
  beforeEach(() => {
    fixture.drafts.mockReset();
    fixture.env.PAGEFORGE_BUILDER = "true";
  });
  it("keeps the builder hidden without opening an account when disabled", async () => {
    fixture.env.PAGEFORGE_BUILDER = "false";
    await expect(requirePageForgeBuilder()).rejects.toMatchObject({
      digest: "NEXT_HTTP_ERROR_FALLBACK;404",
    });
    expect(fixture.drafts).not.toHaveBeenCalled();
  });
  it("requires sign-in even when the preview flag is on", async () => {
    fixture.drafts.mockRejectedValue(new AuthAccessError());
    await expect(requirePageForgeBuilder()).rejects.toMatchObject({
      digest: expect.stringContaining(";/login;"),
    });
    await expect(requirePageForgeBuilder("https://outside.example")).rejects.toMatchObject({
      digest: expect.stringContaining(";/login;"),
    });
  });
  it("opens only the authenticated draft workspace", async () => {
    const drafts = { listSites: vi.fn() };
    fixture.drafts.mockResolvedValue(drafts);
    await expect(requirePageForgeBuilder()).resolves.toBe(drafts);
  });
});
