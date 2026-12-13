// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NotificationClient } from "@shared/notifications/client";

import { JobNotifications } from "./job-notifications";

vi.mock("@shared/notifications", () => ({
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
