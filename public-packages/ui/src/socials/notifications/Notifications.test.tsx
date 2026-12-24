// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Notifications } from "./Notifications";

const items = [
  { id: "1", initials: "AR", read: false, time: "Just now", title: "Your portfolio was published" },
  { id: "2", initials: "SL", read: true, time: "2 hours ago", title: "A new member joined" },
];

describe("Notifications", () => {
  afterEach(cleanup);

  it("labels the trigger with the unread count and shows the dot", () => {
    const { container } = render(<Notifications items={items} />);
    expect(screen.getByRole("button", { name: "Notifications, 1 unread" })).toBeTruthy();
    expect(container.querySelector('[data-slot="activity-panel-unread"]')).not.toBeNull();
  });

  it("opens and closes the panel and reports the change", () => {
    const onOpenChange = vi.fn();
    render(<Notifications items={items} onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Notifications, 1 unread" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("dialog", { name: "Notifications" })).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it("anchors the default disclosure without putting the panel in the header flow", () => {
    const { container } = render(<Notifications items={items} />);
    const trigger = screen.getByRole("button", { name: "Notifications, 1 unread" });
    fireEvent.click(trigger);
    const panel = screen.getByRole("dialog", { name: "Notifications" });
    expect(container.contains(panel)).toBe(false);
    expect(trigger.getAttribute("aria-controls")).toBe(panel.id);
    expect(trigger.getAttribute("aria-label")).toBe("Notifications, 1 unread");
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Notifications defaultOpen items={items} />);
    const trigger = screen.getByRole("button", { name: "Notifications, 1 unread" });
    fireEvent.keyDown(screen.getByRole("dialog", { name: "Notifications" }), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Notifications" })).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("shows an empty message when there are no notifications", () => {
    render(<Notifications defaultOpen />);
    expect(screen.getByText("No notifications yet")).toBeTruthy();
  });

  it("announces loading politely and shows an error alert with retry", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<Notifications defaultOpen state="loading" />);
    expect(screen.getByText("Loading notifications").closest("[role='status']")).not.toBeNull();
    rerender(<Notifications defaultOpen onRetry={onRetry} state="error" />);
    expect(screen.getByRole("alert").textContent).toContain("Something went wrong");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("passes the clicked item id to onItemClick", () => {
    const onItemClick = vi.fn();
    render(<Notifications defaultOpen items={items} onItemClick={onItemClick} />);
    fireEvent.click(screen.getByRole("button", { name: /Your portfolio was published/ }));
    expect(onItemClick).toHaveBeenCalledWith("1");
  });

  it("shows and announces the host's copy, including the unread text", () => {
    const copy = {
      errorTitle: "Bir sorun oluştu",
      heading: "Bildirimler",
      retry: "Tekrar dene",
      triggerLabel: "Bildirimler",
      unreadCount: "{count} okunmamış",
      unreadItem: "Okunmamış",
    };
    const { rerender } = render(<Notifications copy={copy} defaultOpen items={items} />);
    expect(screen.getByRole("button", { name: "Bildirimler, 1 okunmamış" })).toBeTruthy();
    expect(screen.getByText("Okunmamış")).toBeTruthy();
    expect(screen.queryByText("Unread")).toBeNull();
    rerender(<Notifications copy={copy} defaultOpen onRetry={() => {}} state="error" />);
    expect(screen.getByRole("alert").textContent).toContain("Bir sorun oluştu");
    expect(screen.getByRole("button", { name: "Tekrar dene" })).toBeTruthy();
  });

  it("renders items and See all as links when given an address, keeping the callbacks", () => {
    const onItemClick = vi.fn();
    const onSeeAll = vi.fn();
    render(
      <Notifications
        defaultOpen
        items={[{ ...items[0], href: "/inbox/1" } as (typeof items)[number]]}
        onItemClick={onItemClick}
        onSeeAll={onSeeAll}
        seeAllHref="/inbox"
      />,
    );
    const item = screen.getByRole("link", { name: /Your portfolio was published/ });
    const all = screen.getByRole("link", { name: "See all notifications" });
    expect(item.getAttribute("href")).toBe("/inbox/1");
    expect(all.getAttribute("href")).toBe("/inbox");
    fireEvent.click(item);
    expect(onItemClick).toHaveBeenCalledWith("1");
  });

  it("announces a notice politely only when the host supplies the area", () => {
    const { rerender } = render(<Notifications defaultOpen items={items} />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<Notifications defaultOpen items={items} notice={null} />);
    expect(screen.getByRole("status").textContent).toBe("");
    rerender(<Notifications defaultOpen items={items} notice="You are offline." />);
    expect(screen.getByRole("status").textContent).toBe("You are offline.");
  });

  it("can show the unread number, capped at 99+", () => {
    const { container } = render(
      <Notifications items={items} unreadBadge="count" unreadCount={120} />,
    );
    expect(container.querySelector('[data-slot="activity-panel-unread"]')?.textContent).toBe("99+");
  });
});
