import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  client: { from: vi.fn() },
  requireConfirmedUser: vi.fn(),
}));

vi.mock("../../../db/clients/server", () => ({
  createClient: async () => mocks.client,
}));

vi.mock("@mydevstudio/services/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@mydevstudio/services/auth")>()),
  requireConfirmedUser: mocks.requireConfirmedUser,
}));

import { AuthAccessError } from "@mydevstudio/services/auth";

import { loadSectionLibrary, saveSectionLibrary } from "./section-library";

const owner = { id: "owner-1" };
const template = {
  format: "mydevstudio.sections",
  id: "11111111-1111-4111-8111-111111111111",
  includesContent: false,
  name: "Pricing preset",
  sections: [],
  version: 1,
};

type Terminal = { data: unknown; error: unknown };

// Records every builder call so tests can assert on the write path.
function storage(result: Terminal) {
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
  mocks.client.from.mockReturnValue(builder);
  return calls;
}

describe("section library service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireConfirmedUser.mockResolvedValue(owner);
  });

  it("returns an empty library at revision 0 when nothing is saved", async () => {
    storage({ data: null, error: null });

    await expect(loadSectionLibrary()).resolves.toEqual({
      ok: true,
      revision: 0,
      templates: [],
    });
  });

  it("returns a sign-in error instead of reading storage for an unconfirmed account", async () => {
    mocks.requireConfirmedUser.mockRejectedValue(new AuthAccessError());

    await expect(loadSectionLibrary()).resolves.toEqual({
      error: "Sign in to access your private template library.",
      ok: false,
    });
    expect(mocks.client.from).not.toHaveBeenCalled();
  });

  it("rejects invalid input without writing to storage", async () => {
    const calls = storage({ data: null, error: null });

    const result = await saveSectionLibrary({ revision: 0, templates: [{}] });

    expect(result.ok).toBe(false);
    expect(calls.some(({ method }) => method === "insert" || method === "update")).toBe(false);
  });

  it("writes the next revision when the stored revision matches", async () => {
    const calls = storage({ data: { revision: 3, templates: [template] }, error: null });

    const result = await saveSectionLibrary({ revision: 2, templates: [template] });

    expect(result).toEqual({ ok: true, revision: 3, templates: [template] });
    const update = calls.find(({ method }) => method === "update");
    expect(update?.args[0]).toMatchObject({ revision: 3 });
    expect(calls).toContainEqual({ args: ["revision", 2], method: "eq" });
  });

  it("reports a conflict when another tab already advanced the revision", async () => {
    storage({ data: null, error: null });

    await expect(saveSectionLibrary({ revision: 2, templates: [] })).resolves.toEqual({
      error: "Another tab changed your templates. Reload the library before saving.",
      ok: false,
    });
  });
});
