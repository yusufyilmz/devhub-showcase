// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptyProfile } from "@internal/types";

import { ProfilePublication } from "./ProfilePublication";

function renderOwner(canSchedule = true) {
  const change = vi.fn().mockResolvedValue({ isPublic: false, ok: true, revision: 3 });
  const actions = {
    change,
    changeSchedule: vi.fn().mockResolvedValue({ ok: true, result: true }),
    load: vi.fn().mockResolvedValue({
      currentRevision: 3,
      ok: true,
      published: { revision: 2, updated_at: "2026-12-01", username: "alex-before" },
      publishedCv: null,
    }),
    loadSchedule: vi.fn().mockResolvedValue({
      ok: true,
      result: [
        {
          error: null,
          id: "job-1",
          revision: 2,
          run_at: "2026-12-24T10:00:00Z",
          state: "pending",
          timezone: "UTC",
          username: "alex-before",
        },
      ],
    }),
  };
  render(
    <ProfilePublication
      actions={actions}
      canSchedule={canSchedule}
      dirty={false}
      disabled={false}
      id="portfolio-1"
      lang="en"
      onChanged={vi.fn()}
      profile={createEmptyProfile({ email: "alex@example.test" })}
      publicOrigin="https://studio.example.test"
      revision={3}
      username="alex-after"
    />,
  );
  return actions;
}

describe("publication on the Studio host", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("allows cancellation without offering new schedules when Studio has no active worker", async () => {
    const { changeSchedule } = renderOwner(false);
    const cancel = await screen.findByRole("button", { name: "Cancel scheduled publication" });
    expect(screen.getByText(/new schedules are unavailable/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Review publication" }));
    expect(screen.queryByRole("button", { name: "Confirm scheduled publication" })).toBeNull();
    expect(screen.getByRole("button", { name: "Confirm publication" })).toBeTruthy();
    fireEvent.click(cancel);
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Cancel scheduled publication" })).toBeNull(),
    );
    expect(changeSchedule).toHaveBeenCalledWith("portfolio-1", {
      kind: "cancel",
      scheduleId: "job-1",
    });
  });

  it("shows the reviewed address separately from the live name and asks before withdrawal", async () => {
    const confirm = vi
      .spyOn(window, "confirm")
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true);
    const { change } = renderOwner();
    expect(screen.getByText("https://studio.example.test/alex-after")).toBeTruthy();
    expect((await screen.findByRole("link")).getAttribute("href")).toBe(
      "https://studio.example.test/alex-before",
    );
    const withdraw = screen.getByRole("button", { name: "Withdraw public website and CV" });
    fireEvent.click(withdraw);
    expect(confirm).toHaveBeenCalledWith(expect.stringMatching(/draft/i));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(withdraw);
    await waitFor(() =>
      expect(change).toHaveBeenCalledWith("portfolio-1", { publish: false, revision: 3 }),
    );
  });
});
