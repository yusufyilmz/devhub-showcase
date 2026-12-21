import { beforeEach, describe, expect, it, vi } from "vitest";

const cacheState = vi.hoisted(() => ({
  stores: [] as Map<unknown, unknown>[],
}));
const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  getUser: vi.fn(),
  lookup: vi.fn(),
}));

// React's cache is request-scoped in server rendering, but is a pass-through
// when a Vitest test invokes async functions outside React's server dispatcher.
vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    cache: (fn: (...args: unknown[]) => unknown) => {
      const entries = new Map<unknown, unknown>();
      cacheState.stores.push(entries);
      return (...args: unknown[]) => {
        const key = args.length ? args[0] : null;
        if (!entries.has(key)) entries.set(key, fn(...args));
        return entries.get(key);
      };
    },
  };
});
vi.mock("@mydevstudio/services/auth/server", () => ({ createClient: mocks.createClient }));

import { profile } from "@internal/types";

import { readWorkspaceSnapshot, requireAdmin, requireWorkspace } from "./get-auth";

describe("workspace request cache", () => {
  const ownerId = "owner-id";
  const user = { email_confirmed_at: "2026-11-20", id: ownerId };
  const existing = { data: { id: "portfolio-id" }, error: null };
  const snapshot = {
    data: {
      document: profile,
      id: existing.data.id,
      is_public: false,
      revision: 1,
      updated_at: "2026-11-20T00:00:00Z",
      username: "alice",
    },
    error: null,
  };

  function studioClient() {
    const filters = { eq: () => filters, maybeSingle: mocks.lookup };
    return { auth: { getUser: mocks.getUser }, from: () => ({ select: () => filters }) };
  }

  beforeEach(() => {
    vi.resetAllMocks();
    for (const entries of cacheState.stores) entries.clear();
    mocks.createClient.mockResolvedValue(studioClient());
    mocks.getUser.mockResolvedValue({ data: { user }, error: null });
    mocks.lookup.mockResolvedValue(existing);
  });

  it("shares one authenticated workspace across callers in the same request", async () => {
    const first = await requireWorkspace();
    const second = await requireWorkspace();

    expect(second).toBe(first);
    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.getUser).toHaveBeenCalledOnce();
    expect(mocks.lookup).toHaveBeenCalledTimes(2);
  });

  it("reads one snapshot shared by the layout and editor", async () => {
    await requireWorkspace();
    mocks.lookup.mockResolvedValue(snapshot);
    const first = await readWorkspaceSnapshot();
    const second = await readWorkspaceSnapshot();

    expect(second).toBe(first);
    expect(first?.username).toBe("alice");
    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.lookup).toHaveBeenCalledTimes(3);
  });

  it("separates workspace cache entries by provided client", async () => {
    type Client = NonNullable<Parameters<typeof requireWorkspace>[0]>;
    const first = studioClient() as unknown as Client;
    const second = studioClient() as unknown as Client;

    await requireWorkspace(first);
    await requireWorkspace(first);
    await requireWorkspace(second);

    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.getUser).toHaveBeenCalledTimes(2);
    expect(mocks.lookup).toHaveBeenCalledTimes(4);
  });

  it("keeps moderation authorization uncached", async () => {
    await requireAdmin();
    await requireAdmin();

    expect(mocks.createClient).toHaveBeenCalledTimes(2);
    expect(mocks.lookup).toHaveBeenCalledTimes(2);
  });
});
