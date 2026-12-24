// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotificationInbox, NotificationMarkAll } from "./NotificationInbox";

const entry = { dateTime: "2026-12-20T21:30:00Z", href: "/a/1", id: "1", time: "00:30" };
const groups = [
  {
    entries: [
      { ...entry, title: "Outbid", unread: true },
      { ...entry, id: "2", title: "Won" },
    ],
    heading: "Today",
    id: "today",
  },
];

describe("NotificationInbox", () => {
  afterEach(cleanup);

  it("names each action after its entry and submits the id, operation and fields", async () => {
    const action = vi.fn();
    render(<NotificationInbox action={action} fields={{ locale: "tr" }} groups={groups} />);
    expect(screen.queryByRole("button", { name: "Mark as read: Won" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Mark as read: Outbid" }));
    await waitFor(() => expect(action).toHaveBeenCalled());
    const form: FormData = action.mock.calls[0]?.[0];
    expect(Object.fromEntries(form)).toMatchObject({ id: "1", locale: "tr" });
  });

  it("marks all through the given entry", () => {
    const { container } = render(<NotificationMarkAll action={() => {}} through="1" />);
    expect(container.querySelector<HTMLInputElement>("input[name='id']")?.value).toBe("1");
  });

  it("shows the empty, failure and paging states", () => {
    const { rerender } = render(<NotificationInbox action={() => {}} groups={[]} />);
    expect(screen.getByText("You have no notifications.")).toBeTruthy();
    rerender(<NotificationInbox action={() => {}} groups={[]} loadFailed olderHref="/older" />);
    expect(screen.getByRole("alert").textContent).toContain("could not be loaded");
    expect(screen.queryByText("You have no notifications.")).toBeNull();
    expect(screen.getByRole("link", { name: "Older notifications" }).getAttribute("href")).toBe(
      "/older",
    );
  });
});
