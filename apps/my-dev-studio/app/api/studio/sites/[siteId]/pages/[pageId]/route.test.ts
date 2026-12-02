import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  confirm: vi.fn(),
  enabled: vi.fn(),
  read: vi.fn(),
  save: vi.fn(),
}));

vi.mock("@/services/pageforge/builder-access", () => ({ isPageForgeEnabled: mocks.enabled }));

vi.mock("@shared/auth", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@shared/auth")>()),
  requireConfirmedUser: mocks.confirm,
}));
vi.mock("@shared/lib/supabase", () => ({ createServerClient: async () => ({ auth: {} }) }));
vi.mock("@shared/lib/repositories/pageforge", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@shared/lib/repositories/pageforge")>()),
  PageForgeDraftRepository: class {
    readPage = mocks.read;
  },
}));
vi.mock("@shared/lib/services/pageforge", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@shared/lib/services/pageforge")>()),
  savePageForgeEdits: mocks.save,
}));

import { AuthAccessError } from "@shared/auth";
import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";

import * as route from "./route";

const siteId = "10000000-0000-4000-8000-000000000001";
const pageId = "10000000-0000-4000-8000-000000000002";
const requestId = "10000000-0000-4000-8000-000000000003";
const url = `https://studio.example/api/studio/sites/${siteId}/pages/${pageId}`;
const context = { params: Promise.resolve({ pageId, siteId }) };

function patch(origin: string, body: unknown) {
  return new Request(url, {
    body: JSON.stringify(body),
    headers: { "content-type": "application/json", origin },
    method: "PATCH",
  });
}

const edit = {
  expectedRevision: 1,
  operations: [{ layout: "flow", relocateAside: true, type: "layout" }],
  requestId,
};

describe("PageForge page API", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.enabled.mockReturnValue(true);
    mocks.confirm.mockResolvedValue({ id: "owner" });
  });

  it("hides the draft endpoint when the builder is disabled", async () => {
    mocks.enabled.mockReturnValueOnce(false);
    expect((await route.GET(new Request(url), context)).status).toBe(404);
    expect(mocks.confirm).not.toHaveBeenCalled();
  });

  it("rejects cross-origin edits before requesting identity", async () => {
    expect("PATCH" in route).toBe(true);
    const response = await route.PATCH(patch("https://foreign.example", edit), context);
    expect(response.status).toBe(403);
    expect(mocks.confirm).not.toHaveBeenCalled();
  });

  it("requires a confirmed user and returns a private miss for a foreign page", async () => {
    mocks.confirm.mockRejectedValueOnce(new AuthAccessError());
    expect((await route.GET(new Request(url), context)).status).toBe(401);
    mocks.read.mockResolvedValue(null);
    const response = await route.GET(new Request(url), context);
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it("rejects malformed operations and propagates revision conflicts", async () => {
    expect(
      (await route.PATCH(patch("https://studio.example", { ...edit, operations: [] }), context))
        .status,
    ).toBe(400);
    expect(mocks.save).not.toHaveBeenCalled();
    mocks.save.mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    expect((await route.PATCH(patch("https://studio.example", edit), context)).status).toBe(409);
    mocks.save.mockResolvedValueOnce({ revision: 2 });
    const response = await route.PATCH(patch("https://studio.example", edit), context);
    expect(await response.json()).toEqual({ revision: 2 });
    expect(mocks.save).toHaveBeenCalledWith(expect.anything(), { pageId, siteId }, edit);
  });
});
