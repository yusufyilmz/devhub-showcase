// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FitnessWorkspace } from "./FitnessWorkspace";

const day = {
  activities: [],
  date: "2026-12-19",
  enabled: false,
  notices: [],
  reminders: [],
  revision: 5,
  timezone: "UTC",
};
describe("Fitness workspace", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
  it("loads the account and sends only the reminder command with the current revision", async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(Response.json(day))
      .mockResolvedValueOnce(Response.json({ ...day, enabled: true, revision: 6 }));
    vi.stubGlobal("fetch", fetch);
    render(<FitnessWorkspace accountId="owner" />);
    await screen.findByText("Daily schedule");
    fireEvent.click(screen.getByText("Reminders"));
    fireEvent.click(screen.getByRole("switch", { name: "Fitness reminders" }));
    fireEvent.click(screen.getByRole("button", { name: "Save reminders" }));
    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    const options = fetch.mock.calls[1]?.[1];
    expect(options.headers["x-fitness-account"]).toBe("owner");
    expect(JSON.parse(options.body)).toEqual({
      change: {
        action: "reminders",
        enabled: true,
        reminders: [expect.objectContaining({ enabled: false, id: "new" })],
      },
      date: day.date,
      revision: 5,
    });
    await screen.findByText("Changes saved.");
  });
  it("keeps the reminder draft after a conflict and hides private data on account mismatch", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(Response.json(day))
        .mockResolvedValueOnce(Response.json(null, { status: 409 }))
        .mockResolvedValueOnce(Response.json(null, { status: 401 })),
    );
    render(<FitnessWorkspace accountId="owner" />);
    fireEvent.click(await screen.findByText("Reminders"));
    fireEvent.change(screen.getByDisplayValue("Water break"), { target: { value: "Half time" } });
    fireEvent.click(screen.getByRole("button", { name: "Save reminders" }));
    await screen.findByText(/changed in another tab/);
    expect(screen.getByDisplayValue("Half time")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reload schedule" }));
    await screen.findByText(/Sign in again/);
    expect(screen.queryByDisplayValue("Half time")).toBeNull();
  });
  it("warns before saving across a day change without clearing the draft", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    const request = vi
      .fn()
      .mockResolvedValueOnce(Response.json(day))
      .mockResolvedValueOnce(Response.json({ ...day, date: "2026-12-20" }));
    render(<FitnessWorkspace accountId="owner" request={request} />);
    fireEvent.click(await screen.findByText("Reminders"));
    fireEvent.change(screen.getByDisplayValue("Water break"), { target: { value: "Keep this" } });
    await act(() => vi.advanceTimersByTimeAsync(60000));
    expect(screen.getByText(/changed in another tab/)).toBeTruthy();
    expect(screen.getByDisplayValue("Keep this")).toBeTruthy();
  });
});
