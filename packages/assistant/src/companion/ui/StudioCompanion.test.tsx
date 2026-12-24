// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { accountPreferenceSession } from "../account-preference-session";
import type { CompanionEvent } from "../types";
import { useActivity } from "../useActivity";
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
    vi.restoreAllMocks();
  });
  it.each([false, true])("starts at 60 px without a saved size, signed in %s", (signedIn) => {
    const { container } = render(<StudioCompanion autoTips={false} signedIn={signedIn} />);
    const dock = container.querySelector<HTMLElement>('[data-slot="agent-companion"]');
    expect(dock?.style.getPropertyValue("--agent-launcher-size")).toBe("60px");
    expect(dock?.style.getPropertyValue("--agent-custom-size")).toBe("");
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
  it("keeps background tabs quiet on reconnect and announces a match only once", async () => {
    const feed = vi.fn().mockResolvedValue({
      events: [
        {
          category: "jobs",
          id: "a",
          message: "New listing",
          occurredAt: 1,
          priority: 1,
          title: "Match",
        },
      ],
      scope: "a",
    });
    render(<GuidedCompanion agent="studio" feed={feed} href="/chat" label="Chat" scope="a" />);
    expect((await screen.findByText("New listing")).closest('[role="status"]')).toBeTruthy();
    fireEvent(window, new Event("blur"));
    fireEvent(window, new Event("online"));
    expect(feed).toHaveBeenCalledTimes(1);
    fireEvent(window, new Event("focus"));
    expect((await screen.findByText("New listing")).closest('[role="status"]')).toBeNull();
  });
  it("resumes a paused burst at the snooze deadline and expires the last alert on time", async () => {
    vi.useFakeTimers();
    const now = Date.now();
    accountPreferenceSession.load(
      {
        "activity:studio": { read: [], until: now + 2000, updatedAt: now },
      },
      "owner",
    );
    const event = {
      category: "jobs",
      expiresAt: now + 3500,
      id: "job",
      message: "Match received",
      occurredAt: now,
      priority: 1,
      title: "Match",
    };
    const feed = async () => ({
      events: [
        event,
        event,
        { ...event, expiresAt: now + 1500, id: "urgent", message: "Expired", priority: 3 },
      ],
      scope: "owner",
    });
    render(<GuidedCompanion agent="studio" feed={feed} href="/chat" label="Chat" scope="owner" />);
    await act(() => vi.advanceTimersByTimeAsync(0));
    await act(() => vi.advanceTimersByTimeAsync(1500));
    await act(() => vi.advanceTimersByTimeAsync(499));
    expect(screen.queryByText("Match received")).toBeNull();
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(screen.getByText("Match received")).toBeTruthy();
    expect(screen.queryByText("Expired")).toBeNull();
    await act(() => vi.advanceTimersByTimeAsync(1500));
    expect(screen.queryByText("Match received")).toBeNull();
  });
  it("loads older activity on demand without repeating matches", async () => {
    accountPreferenceSession.load({}, "owner");
    const api = vi.fn(async (url: string) =>
      Response.json(
        !url.includes("events")
          ? { completed: [], features: [], scope: "owner" }
          : url.includes("cursor=")
            ? {
                events: [
                  { id: "job", occurredAt: 2 },
                  { id: "previous", occurredAt: 1 },
                ],
                scope: "owner",
              }
            : { cursor: "30", events: [{ id: "job", occurredAt: 2 }], scope: "owner" },
      ),
    );
    vi.stubGlobal("fetch", api);
    render(<StudioCompanion signedIn />);
    await screen.findByText("You have new job matches.");
    fireEvent.click(screen.getByLabelText("Open feature guide"));
    fireEvent.click(await screen.findByRole("button", { name: "Show older activity" }));
    await waitFor(() =>
      expect(screen.getAllByRole("link", { name: "Review matches" })).toHaveLength(2),
    );
    expect(screen.queryByRole("button", { name: "Show older activity" })).toBeNull();
  });
  it("keeps older pages in history without repeating a dismissed alert", async () => {
    accountPreferenceSession.load({}, "owner");
    const feed = async (_signal: AbortSignal, cursor = "0") => {
      const offset = Number(cursor);
      return {
        cursor: offset < 90 ? String(offset + 30) : undefined,
        events: Array.from({ length: 30 }, (_, index) => ({
          category: "jobs",
          id: `job-${offset + index}`,
          message: "Match",
          occurredAt: 120 - offset - index,
          priority: 1,
          title: "New match",
        })),
        scope: "owner",
      };
    };
    const { result } = renderHook(() => useActivity("owner", feed, false, "studio"));
    await waitFor(() => expect(result.current.current?.id).toBe("job-0"));
    for (const count of [60, 90, 120]) {
      await act(async () => result.current.more?.());
      expect(result.current.history).toHaveLength(count);
    }
    act(() => result.current.dismiss());
    expect(result.current.current).toBeUndefined();
    expect(result.current.unread).toBe(false);
    expect(result.current.history).toHaveLength(120);
    expect(accountPreferenceSession.get("activity:studio")).toMatchObject({
      read: Array.from({ length: 30 }, (_, index) => `job-${index}`),
    });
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
    expect(accountPreferenceSession.get("activity:studio")).toMatchObject({
      read: ["job"],
      until: 0,
    });
    fireEvent.click(screen.getByLabelText("Open feature guide"));
    expect((await screen.findByRole("link", { name: "Review matches" })).getAttribute("href")).toBe(
      "/studio/jobs",
    );
    act(() => accountPreferenceSession.load({}, "other"));
    expect(screen.queryByText("Review matches")).toBeNull();
  });
});
