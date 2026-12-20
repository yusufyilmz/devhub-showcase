import { beforeEach, describe, expect, it, vi } from "vitest";

import { createCvVariant, profile } from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";
import { AuthAccessError } from "@mydevstudio/services/auth";

const mocks = vi.hoisted(() => ({
  client: { from: vi.fn() },
  requireConfirmedUser: vi.fn(),
}));

vi.mock("../../db/clients/server", () => ({
  createClient: async () => mocks.client,
}));

vi.mock("@mydevstudio/services/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@mydevstudio/services/auth")>()),
  requireConfirmedUser: mocks.requireConfirmedUser,
}));

import { loadCvLibrary, readCvVariant, saveCvLibrary } from "./cv-library";
import { bindProfileWorkspace } from "./workspace-client";

const owner = { id: "owner-1" };

type Terminal = { data: unknown; error: unknown };

// Records every builder call so tests can assert on the owner filter and revision guard.
function storage(result: Terminal, client = mocks.client) {
  const calls: { method: string; args: unknown[] }[] = [];
  const builder: Record<string, unknown> = {};
  for (const method of ["select", "eq", "insert", "update"]) {
    builder[method] = (...args: unknown[]) => {
      calls.push({ args, method });
      return builder;
    };
  }
  builder.maybeSingle = async () => result;
  builder.single = async () => result;
  client.from.mockReturnValue(builder);
  return calls;
}

describe("CV version library service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireConfirmedUser.mockResolvedValue(owner);
  });

  it("uses the supplied workspace session for every CV operation without consulting Studio", async () => {
    const version = createCvVariant(profile, 1, "Saved version");
    const stored = { revision: 3, variants: [version] };
    const app = { from: vi.fn() };
    const calls = storage({ data: stored, error: null }, app);
    const client = app as unknown as SupabaseDbClient;
    const workspace = bindProfileWorkspace({ readProfile: async () => null }, client);

    await expect(loadCvLibrary(workspace)).resolves.toEqual({ ...stored, ok: true });
    await expect(readCvVariant(version.id, workspace)).resolves.toEqual({
      revision: 3,
      variant: version,
    });
    await expect(saveCvLibrary({ ...stored, revision: 2 }, workspace)).resolves.toEqual({
      ...stored,
      ok: true,
    });

    expect(mocks.client.from).not.toHaveBeenCalled();
    expect(mocks.requireConfirmedUser).toHaveBeenCalledWith(client);
    expect(
      calls.filter(({ method, args }) => method === "eq" && args[0] === "owner_id"),
    ).toHaveLength(3);
  });

  it("never falls back to Studio for an unbound workspace", async () => {
    const invalid = { readProfile: async () => null };
    await expect(loadCvLibrary(invalid)).resolves.toMatchObject({ ok: false });
    await expect(saveCvLibrary({ revision: 0, variants: [] }, invalid)).resolves.toMatchObject({
      ok: false,
    });
    await expect(readCvVariant("missing", invalid)).rejects.toThrow();
    expect(mocks.client.from).not.toHaveBeenCalled();
  });

  it("returns an empty library at revision 0 when nothing is saved", async () => {
    storage({ data: null, error: null });

    await expect(loadCvLibrary()).resolves.toEqual({ ok: true, revision: 0, variants: [] });
  });

  it("loads only the signed-in owner's row", async () => {
    const calls = storage({ data: null, error: null });

    await loadCvLibrary();

    expect(calls).toContainEqual({ args: ["owner_id", "owner-1"], method: "eq" });
  });

  it("returns an auth error for anonymous readers without touching storage", async () => {
    mocks.requireConfirmedUser.mockRejectedValue(new AuthAccessError());

    await expect(loadCvLibrary()).resolves.toEqual({
      error: "Sign in to access your private CV version library.",
      ok: false,
    });
    expect(mocks.client.from).not.toHaveBeenCalled();
  });

  it("rejects invalid input before any write", async () => {
    const calls = storage({ data: null, error: null });

    const result = await saveCvLibrary({ revision: -1, variants: [] });

    expect(result.ok).toBe(false);
    expect(calls.some((call) => call.method === "update" || call.method === "insert")).toBe(false);
  });

  it("reports a stale revision as a conflict and never overwrites another revision", async () => {
    const calls = storage({ data: null, error: null });
    const version = createCvVariant(profile, 1, "Default");

    const result = await saveCvLibrary({ revision: 4, variants: [version] });

    expect(result).toEqual({
      error: "Another tab changed your variants. Reload the library before saving.",
      ok: false,
    });
    expect(calls).toContainEqual({ args: ["revision", 4], method: "eq" });
    expect(calls).toContainEqual({ args: ["owner_id", "owner-1"], method: "eq" });
  });

  it("saves at revision + 1 for the owner and returns the stored revision", async () => {
    const version = createCvVariant(profile, 1, "Default");
    const calls = storage({
      data: { revision: 6, variants: [version] },
      error: null,
    });

    const result = await saveCvLibrary({ revision: 5, variants: [version] });

    expect(result).toEqual({ ok: true, revision: 6, variants: [version] });
    expect(calls).toContainEqual(
      expect.objectContaining({
        args: [expect.objectContaining({ revision: 6 })],
        method: "update",
      }),
    );
    expect(calls).toContainEqual({ args: ["owner_id", "owner-1"], method: "eq" });
  });

  it("creates the first library at revision 1 for the signed-in owner", async () => {
    const version = createCvVariant(profile, 1, "Default");
    const calls = storage({
      data: { revision: 1, variants: [version] },
      error: null,
    });

    const result = await saveCvLibrary({ revision: 0, variants: [version] });

    expect(result).toEqual({ ok: true, revision: 1, variants: [version] });
    expect(calls).toContainEqual(
      expect.objectContaining({
        args: [expect.objectContaining({ owner_id: "owner-1", revision: 1 })],
        method: "insert",
      }),
    );
  });
});
