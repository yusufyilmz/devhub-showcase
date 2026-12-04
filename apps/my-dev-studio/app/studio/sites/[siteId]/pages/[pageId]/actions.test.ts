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

import { loadPageDraftAction, savePageDraftAction } from "./actions";

const siteId = "10000000-0000-4000-8000-000000000001";
const pageId = "10000000-0000-4000-8000-000000000002";
const requestId = "10000000-0000-4000-8000-000000000003";
const edit = {
  expectedRevision: 1,
  operations: [{ layout: "flow", relocateAside: true, type: "layout" }],
  requestId,
};

describe("PageForge draft actions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.enabled.mockReturnValue(true);
    mocks.confirm.mockResolvedValue({ id: "owner" });
  });

  it("disables draft access when the builder is disabled", async () => {
    mocks.enabled.mockReturnValueOnce(false);
    expect(await loadPageDraftAction(siteId, pageId)).toHaveProperty("status", 404);
    expect(mocks.confirm).not.toHaveBeenCalled();
  });

  it("rechecks the session for writes", async () => {
    mocks.confirm.mockRejectedValueOnce(new AuthAccessError());
    const result = await savePageDraftAction(siteId, pageId, JSON.stringify(edit));
    expect(result).toHaveProperty("status", 401);
    expect(mocks.save).not.toHaveBeenCalled();
  });

  it("requires a confirmed user and returns a private miss for a foreign page", async () => {
    mocks.confirm.mockRejectedValueOnce(new AuthAccessError());
    expect(await loadPageDraftAction(siteId, pageId)).toHaveProperty("status", 401);
    mocks.read.mockResolvedValue(null);
    expect(await loadPageDraftAction(siteId, pageId)).toHaveProperty("status", 404);
  });

  it("rejects malformed or oversized edits and propagates revision conflicts", async () => {
    expect(
      await savePageDraftAction(siteId, pageId, JSON.stringify({ ...edit, operations: [] })),
    ).toHaveProperty("status", 400);
    expect(await savePageDraftAction(siteId, pageId, "x".repeat(250_001))).toHaveProperty(
      "status",
      413,
    );
    expect(mocks.save).not.toHaveBeenCalled();
    const body = JSON.stringify(edit);
    mocks.save.mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    expect(await savePageDraftAction(siteId, pageId, body)).toHaveProperty("status", 409);
    mocks.save.mockResolvedValueOnce({ revision: 2 });
    expect(await savePageDraftAction(siteId, pageId, body)).toEqual({ revision: 2 });
    expect(mocks.save).toHaveBeenCalledWith(expect.anything(), { pageId, siteId }, edit);
  });
});
