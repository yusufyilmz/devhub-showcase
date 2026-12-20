// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotificationClient } from "@mydevstudio/services/notifications/client";

import { JobNotifications } from "./JobNotifications";

vi.mock("@mydevstudio/services/notifications", () => ({
  notificationCapabilities: () => ({
    installed: false,
    notifications: true,
    permission: "granted",
    push: true,
    requiresHomeScreen: false,
    secure: true,
  }),
}));

describe("Job notifications", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("checks a retained browser subscription for each account and lets an unregistered account retry", async () => {
    const subscription = {
      endpoint: "https://example.test/alerts",
      keys: { auth: "test", p256dh: "key" },
    };
    vi.spyOn(NotificationClient.prototype, "subscription").mockResolvedValue(
      subscription as unknown as PushSubscription,
    );
    vi.spyOn(NotificationClient.prototype, "enablePush").mockResolvedValue(subscription);
    const registered = vi.fn().mockResolvedValue({ registered: true });
    const unregistered = vi.fn().mockResolvedValueOnce({ registered: false }).mockResolvedValue({});
    const status = { action: "pushStatus", endpoint: subscription.endpoint };
    const owner = render(<JobNotifications busy={false} change={registered} publicKey="test" />);
    expect(await screen.findByText(/This device is subscribed/)).toBeTruthy();
    expect(registered).toHaveBeenCalledExactlyOnceWith(status);
    owner.unmount();

    render(<JobNotifications busy={false} change={unregistered} publicKey="test" />);
    expect(await screen.findByText(/This device is not subscribed/)).toBeTruthy();
    expect(unregistered).toHaveBeenCalledExactlyOnceWith(status);
    fireEvent.click(screen.getByRole("button", { name: /Enable notifications/ }));
    expect(await screen.findByText(/This device is subscribed/)).toBeTruthy();
    expect(unregistered).toHaveBeenLastCalledWith({ action: "subscribe", subscription });
  });

  it("does not claim success after a failed subscription and allows retry", async () => {
    const subscription = {
      endpoint: "https://example.test/alerts",
      keys: { auth: "test", p256dh: "key" },
    };
    vi.spyOn(NotificationClient.prototype, "subscription").mockResolvedValue(null);
    vi.spyOn(NotificationClient.prototype, "enablePush").mockResolvedValue(subscription);
    const change = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue({});
    render(<JobNotifications busy={false} change={change} publicKey="test" />);
    const button = await screen.findByRole("button", { name: /Enable notifications/ });
    fireEvent.click(button);
    expect(await screen.findByRole("alert")).toBeTruthy();
    fireEvent.click(button);
    expect(
      (await screen.findByText("Notifications enabled on this device.")).closest('[role="status"]'),
    ).toBeTruthy();
    expect(change).toHaveBeenLastCalledWith({ action: "subscribe", subscription });
  });
});
