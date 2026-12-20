// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ProfileMenu } from "./ProfileMenu";

const identity = { handle: "@ada", initials: "AL", name: "Ada Lovelace" };
const groups = [
  { id: "empty", items: [], label: "Admin" },
  { id: "jobs", items: [{ href: "/saved", label: "Saved jobs" }], label: "Jobs" },
  { id: "billing", items: [{ href: "/billing", label: "Billing" }] },
];

describe("ProfileMenu", () => {
  afterEach(cleanup);

  it("opens a compact dropdown by default and skips empty groups", async () => {
    render(<ProfileMenu {...identity} aria-label="Account" groups={groups} />);
    const trigger = screen.getByRole("button", { name: "Account, AL" });
    expect(trigger.getAttribute("data-layout")).toBe("compact");
    expect(screen.queryByRole("menu")).toBeNull();
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "Enter" });
    const menu = await screen.findByRole("menu", { name: "Account, AL" });
    expect(screen.getByText("@ada")).toBeTruthy();
    expect(screen.queryByText("Admin")).toBeNull();
    expect(screen.getByRole("group", { name: "Jobs" })).toBeTruthy();
    expect(screen.getAllByRole("separator")).toHaveLength(1);
    expect(screen.getAllByRole("menuitem").map((item) => item.getAttribute("href"))).toEqual([
      "/saved",
      "/billing",
    ]);
    fireEvent.keyDown(menu, { key: "Escape" });
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("calls the supplied sign-out action once and disables it while pending", async () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <ProfileMenu {...identity} groups={groups} signOut={{ label: "Sign out", onSelect }} />,
    );
    const trigger = screen.getByRole("button", { name: "Profile menu, AL" });
    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    rerender(
      <ProfileMenu
        {...identity}
        groups={groups}
        signOut={{ disabled: true, label: "Signing out", onSelect }}
      />,
    );
    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false });
    const pending = await screen.findByRole("menuitem", { name: "Signing out" });
    expect(pending.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(pending);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("names the identity and lists only the items it is given", () => {
    render(
      <ProfileMenu handle="@yusufyilmz" initials="YY" name="Yusuf Yılmaz" presentation="panel">
        <a href="/portfolio">My portfolio</a>
      </ProfileMenu>,
    );
    expect(screen.getByRole("region", { name: "Profile menu" })).toBeTruthy();
    expect(screen.getByText("@yusufyilmz")).toBeTruthy();
    expect(screen.getByRole("link", { name: "My portfolio" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Sign out" })).toBeNull();
  });

  it("keeps mobile account actions outside the scrolling destinations", () => {
    const { container } = render(
      <ProfileMenu
        footer={<button type="button">Sign out</button>}
        initials="YY"
        name="Yusuf Yılmaz"
        presentation="panel"
        viewport="mobile"
      >
        <a href="/portfolio">My portfolio</a>
      </ProfileMenu>,
    );

    const body = container.querySelector("[data-slot='profile-menu-body']");
    expect(body?.contains(screen.getByRole("link", { name: "My portfolio" }))).toBe(true);
    expect(body?.contains(screen.getByRole("button", { name: "Sign out" }))).toBe(false);
  });
});
