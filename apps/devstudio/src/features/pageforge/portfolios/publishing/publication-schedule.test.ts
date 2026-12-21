import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";

const mocks = vi.hoisted(() => ({
  managed: vi.fn(),
  rpc: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/services/get-auth", () => ({
  requireWorkspace: mocks.workspace,
  sameOrigin: () => true,
}));
vi.mock("@internal/lib/services/managed-portfolios", () => ({
  managedPortfolioWorkspace: mocks.managed,
}));
vi.mock("@/env", () => ({ env: process.env }));

import { mockProfileWorkspace } from "@/features/auth/services/workspace-fixture";

import { changePublicationSchedule, loadPublicationSchedule } from "./publication-schedule";

const create = {
  kind: "create",
  revision: 5,
  runAt: "2027-01-01T12:00:00Z",
  timezone: "Europe/Madrid",
} as const;
const scheduleId = "0a8e5f2c-5b1e-4f7a-9c3d-2b6e8f1a7c90";

describe("publication schedule actions", () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    vi.stubEnv("CRON_SECRET", "fixture-only-scheduler-secret-32-characters");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "fixture-service");
    mocks.rpc.mockResolvedValue({ data: [], error: null });
    const context = await mockProfileWorkspace(async () => ({ id: "authorized", revision: 5 }), {
      rpc: mocks.rpc,
    });
    mocks.workspace.mockResolvedValue(context);
    mocks.managed.mockResolvedValue(context);
  });
  afterEach(() => vi.unstubAllEnvs());

  it("loads the schedule for the confirmed workspace", async () => {
    expect(await loadPublicationSchedule()).toEqual({ ok: true, result: [] });
    expect(mocks.rpc).toHaveBeenCalledWith("portfolio_schedule_status", {
      profile_id: "authorized",
    });
  });

  it("requires a confirmed workspace before any database call", async () => {
    mocks.workspace.mockRejectedValue(new ProfileAccessError());
    expect(await loadPublicationSchedule()).toMatchObject({ ok: false, status: 403 });
    expect(await changePublicationSchedule(undefined, create)).toMatchObject({
      ok: false,
      status: 403,
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("binds a new schedule to the authorized profile and ignores any injected profile id", async () => {
    const result = await changePublicationSchedule(undefined, {
      ...create,
      profile_id: "victim",
    });
    expect(result).toMatchObject({ ok: false, status: 400 });
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(await changePublicationSchedule(undefined, create)).toEqual({ ok: true, result: [] });
    expect(mocks.rpc).toHaveBeenCalledWith("schedule_portfolio_publication", {
      expected_revision: 5,
      profile_id: "authorized",
      run_at: create.runAt,
      timezone: create.timezone,
    });
  });

  it("cancels only the named schedule for the authorized profile", async () => {
    expect(await changePublicationSchedule(undefined, { kind: "cancel", scheduleId })).toEqual({
      ok: true,
      result: [],
    });
    expect(mocks.rpc).toHaveBeenCalledWith("cancel_portfolio_schedule", {
      profile_id: "authorized",
      schedule_id: scheduleId,
    });
  });

  it("uses the managed lookup only when a managed id is given", async () => {
    await loadPublicationSchedule("managed-1");
    expect(mocks.managed).toHaveBeenCalledWith("managed-1");
    expect(mocks.workspace).not.toHaveBeenCalled();
  });

  it("rejects an unknown change kind and an oversized request", async () => {
    expect(
      await changePublicationSchedule(undefined, {
        kind: "publish-now",
      } as unknown as typeof create),
    ).toMatchObject({ ok: false, status: 400 });
    expect(
      await changePublicationSchedule(undefined, {
        kind: "cancel",
        note: "x".repeat(1100),
        scheduleId,
      } as never),
    ).toMatchObject({ ok: false, status: 413 });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("refuses to schedule when the scheduler is not configured", async () => {
    vi.stubEnv("CRON_SECRET", "");
    expect(await changePublicationSchedule(undefined, create)).toMatchObject({
      ok: false,
      status: 503,
    });
    expect(mocks.rpc).not.toHaveBeenCalledWith("schedule_portfolio_publication", expect.anything());
  });

  it("reports a missing profile without touching the schedule", async () => {
    mocks.workspace.mockResolvedValue(
      await mockProfileWorkspace(async () => null, { rpc: mocks.rpc }),
    );
    expect(await loadPublicationSchedule()).toEqual({
      error: "Profile unavailable.",
      ok: false,
      status: 404,
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
