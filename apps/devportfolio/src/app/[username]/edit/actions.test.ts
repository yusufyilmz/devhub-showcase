import { beforeEach, describe, expect, it, vi } from "vitest";

import { requireUserProfileWorkspace } from "@internal/lib/services/profile";
import { createEmptyProfile } from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";

import { actionOriginAllowed, requireWorkspace } from "@/lib/auth";

import {
  changePublicationAction,
  changePublicationScheduleAction,
  listProfileHistoryAction,
  loadPublicationAction,
  loadPublicationScheduleAction,
  readProfileRevisionAction,
  saveProfileAction,
} from "./actions";

vi.mock(import("@/lib/auth"), () => ({ actionOriginAllowed: vi.fn(), requireWorkspace: vi.fn() }));
vi.mock(
  import("@/env"),
  () =>
    ({
      env: { STUDIO_PUBLICATION_SCHEDULER_ENABLED: false },
      portfolioAccessConfiguration: vi.fn(),
    }) as any,
);

const profile = createEmptyProfile({ email: "alex@example.test" });
const draft = { id: "portfolio-1", profile, revision: 3, username: "alex-demo" };

function ownerClient() {
  const update = vi.fn().mockReturnThis();
  const rpc = vi.fn().mockResolvedValue({ data: 3, error: null });
  const insert = vi.fn().mockResolvedValue({ error: { code: "23505" } });
  const row = {
    document: profile,
    id: draft.id,
    is_public: true,
    revision: 3,
    updated_at: "2026-12-01",
    username: draft.username,
  };
  const maybeSingle = vi.fn().mockResolvedValue({ data: row, error: null });
  const client = {
    auth: {
      getUser: async () => ({
        data: {
          user: { email: "alex@example.test", email_confirmed_at: "2026-12-01", id: "alex" },
        },
      }),
    },
    from: () => ({
      eq: vi.fn().mockReturnThis(),
      insert,
      maybeSingle,
      select: vi.fn().mockReturnThis(),
      update,
    }),
    rpc,
  };
  vi.mocked(requireWorkspace).mockImplementation(() =>
    requireUserProfileWorkspace(client as unknown as SupabaseDbClient),
  );
  return { insert, maybeSingle, row, rpc, update };
}

describe("MyDevPortfolio owner actions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(actionOriginAllowed).mockResolvedValue(true);
  });

  it("denies a cross-origin request before opening a workspace", async () => {
    vi.mocked(actionOriginAllowed).mockResolvedValue(false);
    expect(await saveProfileAction(draft)).toMatchObject({ ok: false, status: 403 });
    expect(await changePublicationAction(draft.id, { publish: true, revision: 3 })).toMatchObject({
      ok: false,
    });
    expect(await listProfileHistoryAction(draft.id)).toMatchObject({ ok: false });
    expect(requireWorkspace).not.toHaveBeenCalled();
  });

  it("blocks another account's stale editor, history, publication and schedule", async () => {
    const { rpc, update } = ownerClient();
    const id = "unrelated";
    expect(await saveProfileAction({ ...draft, id })).toMatchObject({
      code: "forbidden",
      ok: false,
    });
    expect(await loadPublicationAction(id)).toMatchObject({ ok: false });
    expect(await readProfileRevisionAction(2, id)).toMatchObject({ ok: false });
    expect(await changePublicationAction(id, { publish: true, revision: 3 })).toMatchObject({
      ok: false,
    });
    expect(
      await changePublicationScheduleAction(id, {
        kind: "cancel",
        scheduleId: crypto.randomUUID(),
      }),
    ).toMatchObject({ ok: false });
    expect(rpc).not.toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });

  it("keeps the existing publication unchanged when saving a private draft", async () => {
    const { update, rpc } = ownerClient();
    expect(await saveProfileAction(draft)).toMatchObject({ ok: true });
    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({ document: profile, revision: 4, username: "alex-demo" }),
    );
    expect(update.mock.calls[0]?.[0]).not.toHaveProperty("is_public");
    expect(rpc).not.toHaveBeenCalled();
  });

  it("rejects unpublished placeholders, privilege injection and oversized UTF-8 input", async () => {
    const { update } = ownerClient();
    expect(
      await saveProfileAction({ ...draft, username: `cv-${crypto.randomUUID()}` }),
    ).toMatchObject({ ok: false, status: 400 });
    expect(await saveProfileAction({ ...draft, isPublic: true })).toMatchObject({
      ok: false,
      status: 400,
    });
    expect(await saveProfileAction({ ...draft, profile: "ü".repeat(130_000) })).toMatchObject({
      ok: false,
      status: 413,
    });
    expect(update).not.toHaveBeenCalled();
  });

  it("resumes a concurrently provisioned first draft and rejects replay after saving", async () => {
    const { insert, maybeSingle, row, rpc, update } = ownerClient();
    row.username = `cv-${crypto.randomUUID()}`;
    row.is_public = false;
    maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    expect(await saveProfileAction(draft)).toMatchObject({ ok: true });
    row.revision += 1;
    row.username = draft.username;
    expect(await saveProfileAction(draft)).toMatchObject({ code: "stale", ok: false });
    expect(insert).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(1);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("never publishes a placeholder or queues a job without a configured Studio worker", async () => {
    const { row, rpc } = ownerClient();
    row.username = `cv-${crypto.randomUUID()}`;
    expect(await changePublicationAction(draft.id, { publish: true, revision: 3 })).toMatchObject({
      ok: false,
    });
    row.username = draft.username;
    expect(
      await changePublicationScheduleAction(draft.id, {
        kind: "create",
        revision: 3,
        runAt: "2026-12-23T12:00:00Z",
        timezone: "UTC",
      }),
    ).toMatchObject({ ok: false, status: 503 });
    expect(rpc).not.toHaveBeenCalled();
    const scheduleId = crypto.randomUUID();
    expect(
      await changePublicationScheduleAction(draft.id, { kind: "cancel", scheduleId }),
    ).toMatchObject({ ok: true });
    expect(rpc).toHaveBeenCalledWith("cancel_portfolio_schedule", {
      profile_id: draft.id,
      schedule_id: scheduleId,
    });
  });

  it("distinguishes stale saves from username collisions", async () => {
    const { maybeSingle, row } = ownerClient();
    expect(await saveProfileAction({ ...draft, revision: 2 })).toMatchObject({
      code: "stale",
      ok: false,
      status: 409,
    });
    maybeSingle.mockImplementation(async function (this: { update: ReturnType<typeof vi.fn> }) {
      return this.update.mock.calls.length
        ? { data: null, error: { code: "23505" } }
        : { data: row, error: null };
    });
    expect(await saveProfileAction(draft)).toMatchObject({
      code: "username",
      ok: false,
      status: 409,
    });
  });

  it("rejects missing responses instead of claiming publication or rendering invalid schedules", async () => {
    const { rpc } = ownerClient();
    rpc.mockResolvedValue({ data: null, error: null });
    expect(await changePublicationAction(draft.id, { publish: true, revision: 3 })).toMatchObject({
      ok: false,
    });
    expect(await loadPublicationScheduleAction(draft.id)).toMatchObject({ ok: false });
    rpc.mockResolvedValue({ data: [{ run_at: "invalid" }], error: null });
    expect(await loadPublicationScheduleAction(draft.id)).toMatchObject({ ok: false });
    rpc.mockResolvedValue({ data: [], error: null });
    expect(await loadPublicationScheduleAction(draft.id)).toEqual({ ok: true, result: [] });
  });

  it("sends only an authorized saved revision to the atomic publication RPC", async () => {
    const { rpc } = ownerClient();
    for (const input of [
      { publish: true, revision: 2 },
      { dirty: true, publish: true, revision: 3 },
      { profile, publish: true, revision: 3 },
    ]) {
      expect(await changePublicationAction(draft.id, input)).toMatchObject({ ok: false });
    }
    expect(rpc).not.toHaveBeenCalled();
    for (const publish of [true, false]) {
      expect(await changePublicationAction(draft.id, { publish, revision: 3 })).toMatchObject({
        isPublic: publish,
        ok: true,
      });
      expect(rpc).toHaveBeenLastCalledWith("set_portfolio_publication", {
        expected_revision: 3,
        profile_id: draft.id,
        publish,
      });
    }
  });
});
