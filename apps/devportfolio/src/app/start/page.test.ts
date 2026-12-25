import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";

import { readWorkspaceSnapshot } from "@/lib/auth";

import StartPage from "./page";

vi.mock(import("next/navigation"), () => ({
  redirect(path: string) {
    throw new Error(`redirect ${path}`);
  },
}));
vi.mock(import("@/lib/auth"), () => ({ readWorkspaceSnapshot: vi.fn() }));

const start = () =>
  StartPage({ searchParams: Promise.resolve({ layout: "creator", next: "//wrong.example" }) });

describe("start or resume", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("preserves a supported layout when login is required", async () => {
    vi.mocked(readWorkspaceSnapshot).mockRejectedValue(new ProfileAccessError());
    await expect(start()).rejects.toThrow("redirect /login?layout=creator");
  });

  it("does not mistake storage failure for a new owner", async () => {
    vi.mocked(readWorkspaceSnapshot).mockRejectedValue(new Error("storage"));
    await expect(start()).rejects.toThrow("redirect /login?error=setup");
  });
});
