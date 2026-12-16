// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotificationPreferences } from "./NotificationPreferences";

function fixture() {
  return {
    canInstall: true,
    configured: true,
    enabled: false,
    installed: false,
    liveStatus: "connected",
    onAllowForeground: vi.fn(),
    onDisable: vi.fn(),
    onEnable: vi.fn(),
    onInstall: vi.fn(),
    onTest: vi.fn(),
    permission: "default",
    requiresHomeScreen: false,
    supported: true,
  };
}

describe("NotificationPreferences", () => {
  afterEach(cleanup);
  it("blocks concurrent actions and recovers after a rejection", async () => {
    const props = fixture();
    const request = Promise.withResolvers<void>();
    props.onEnable.mockReturnValueOnce(request.promise).mockResolvedValueOnce(undefined);
    render(<NotificationPreferences {...props} />);
    const enable = screen.getByRole("button", { name: /Enable notifications/ });
    fireEvent.click(enable);
    expect(screen.getAllByRole("button").every((b) => b.hasAttribute("disabled"))).toBe(true);
    request.reject(new Error("failure"));
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.click(enable);
    expect(await screen.findByText("Notifications enabled on this device.")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(props.onEnable).toHaveBeenCalledTimes(2);
  });
  it.each([
    { disabled: true },
    { permission: "denied" },
    { configured: false },
    { supported: false },
    { requiresHomeScreen: true },
  ])("blocks enable for %o", (override) => {
    render(<NotificationPreferences {...fixture()} {...override} />);
    expect(
      screen.getByRole("button", { name: /Enable notifications/ }).hasAttribute("disabled"),
    ).toBe(true);
    if ("disabled" in override)
      expect(screen.getAllByRole("button").every((b) => b.hasAttribute("disabled"))).toBe(true);
  });
  it("allows foreground reminders without background delivery", async () => {
    const props = fixture();
    render(<NotificationPreferences {...props} configured={false} />);
    fireEvent.click(screen.getByRole("button", { name: /Allow open-app reminders/ }));
    expect(await screen.findByText(/Open-app reminders allowed/)).toBeTruthy();
    expect(props.onAllowForeground).toHaveBeenCalledTimes(1);
    expect(props.onEnable).not.toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: /Enable notifications/ }).hasAttribute("disabled"),
    ).toBe(true);
  });
  it("lets a subscribed device test and disable", () => {
    render(<NotificationPreferences {...fixture()} enabled permission="granted" />);
    expect(screen.getByRole("button", { name: /Send test/ }).hasAttribute("disabled")).toBe(false);
    expect(screen.getByRole("button", { name: /Disable this/ }).hasAttribute("disabled")).toBe(
      false,
    );
  });
});
