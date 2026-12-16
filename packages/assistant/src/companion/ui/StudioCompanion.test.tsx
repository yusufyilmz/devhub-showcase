// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { accountPreferenceSession } from "@shared/runtime/storage";

import type { CompanionEvent } from "../types";
import { GuidedCompanion } from "./GuidedCompanion";
import { StudioCompanion } from "./StudioCompanion";

describe("Studio companion", () => {
  afterEach(() => {
    cleanup();
    accountPreferenceSession.load(undefined);
    localStorage.clear();
    sessionStorage.clear();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  it("links to a read-only preview and pauses optional suggestions while typing", async () => {
    vi.useFakeTimers();
    render(
      <>
        <input />
        <StudioCompanion />
      </>,
    );
    expect(screen.getByRole("link", { name: "Open Studio assistant" }).getAttribute("href")).toBe(
      "/?chat=preview",
    );
    act(() => screen.getByRole("textbox").focus());
    await act(() => vi.advanceTimersByTimeAsync(121000));
    expect(screen.queryByLabelText("Dismiss feature tip")).toBeNull();
    act(() => screen.getByRole("textbox").blur());
    await act(() => vi.advanceTimersByTimeAsync(1100));
    await act(() => vi.advanceTimersByTimeAsync(120000));
    expect(screen.getByLabelText("Dismiss feature tip")).toBeTruthy();
  });
  it("keeps an unread alert paused as focus moves from a field to its submit button", async () => {
    const feed = async () => ({
      events: [
        {
          category: "jobs",
          id: "job",
          message: "Match",
          occurredAt: 1,
          priority: 1,
          title: "New match",
        },
      ],
      scope: "owner",
    });
    render(
      <>
        <form>
          <input />
          <button type="submit">Create site</button>
        </form>
        <a href="/home">Home</a>
        <GuidedCompanion agent="studio" feed={feed} href="/chat" label="chat" scope="owner" />
      </>,
    );
    await screen.findByText("New match");
    act(() => screen.getByRole("textbox").focus());
    expect(screen.queryByText("New match")).toBeNull();
    act(() => screen.getByRole("button", { name: "Create site" }).focus());
    expect(screen.queryByText("New match")).toBeNull();
    act(() => screen.getByText("Home").focus());
    expect(await screen.findByText("New match")).toBeTruthy();
  });
  it("keeps activity in the guide while paused and resumes without marking it read", async () => {
    accountPreferenceSession.load({}, "owner");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        Response.json(
          url.includes("events")
            ? { events: [{ id: "job", occurredAt: 1 }], scope: "owner" }
            : { completed: [], features: [], scope: "owner" },
        ),
      ),
    );
    const { rerender } = render(<StudioCompanion signedIn />);
    await screen.findByText("You have new job matches.");
    rerender(<StudioCompanion paused signedIn />);
    expect(screen.queryByText("You have new job matches.")).toBeNull();
    expect(document.querySelector('[data-slot="agent-companion-dot"]')).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Open feature guide"));
    expect(await screen.findByRole("link", { name: "Review matches" })).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    rerender(<StudioCompanion signedIn />);
    expect(await screen.findByText("You have new job matches.")).toBeTruthy();
  });
  it("discards late deliveries and hides activity when switching accounts", async () => {
    const pending = Promise.withResolvers<{ scope: string; events: CompanionEvent[] }>();
    const feed = vi
      .fn()
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValue({ events: [], scope: "b" });
    const { rerender } = render(
      <GuidedCompanion agent="studio" feed={feed} href="/chat" label="chat" scope="a" />,
    );
    rerender(<GuidedCompanion agent="studio" feed={feed} href="/chat" label="chat" scope="b" />);
    await act(async () =>
      pending.resolve({
        events: [
          {
            category: "jobs",
            id: "1",
            message: "Match",
            occurredAt: 1,
            priority: 1,
            title: "Private",
          },
        ],
        scope: "a",
      }),
    );
    expect(screen.queryByText("Private")).toBeNull();
    expect(feed.mock.calls[0]?.[0].aborted).toBe(true);
  });
  it("preserves editor notices before showing the signed-in member’s alert", async () => {
    accountPreferenceSession.load({}, "owner");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        Response.json({
          events: [{ id: "match", occurredAt: 1 }],
          scope: "owner",
        }),
      ),
    );
    render(
      <StudioCompanion
        editor={{ notice: { id: "save", message: "Draft saved", title: "Saved" } }}
        signedIn
      />,
    );
    expect(screen.getByText("Draft saved")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Dismiss notification"));
    expect(await screen.findByText("You have new job matches.")).toBeTruthy();
  });
  it("dismisses a real feed bubble and keeps the link in recent activity", async () => {
    accountPreferenceSession.load({}, "owner");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        Response.json(
          url.includes("events")
            ? { events: [{ id: "job", occurredAt: 1 }], scope: "owner" }
            : { completed: [], features: [], scope: "owner" },
        ),
      ),
    );
    render(<StudioCompanion signedIn />);
    fireEvent.click(await screen.findByLabelText("Dismiss notification"));
    expect(screen.queryByText("You have new job matches.")).toBeNull();
    fireEvent.click(screen.getByLabelText("Open feature guide"));
    expect((await screen.findByRole("link", { name: "Review matches" })).getAttribute("href")).toBe(
      "/studio/jobs",
    );
    act(() => accountPreferenceSession.load({}, "other"));
    expect(screen.queryByText("Review matches")).toBeNull();
  });
});
