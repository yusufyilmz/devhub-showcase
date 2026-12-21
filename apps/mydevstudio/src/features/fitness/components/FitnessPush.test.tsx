// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "@internal/config/i18n/react";

import { FitnessPush } from "./FitnessPush";

const path = "/studio/fitness/notifications";
const endpoint = "https://fcm.googleapis.com/private";
const subscription = { endpoint, keys: { auth: "private", p256dh: "key" } };
const push = vi.hoisted(() => ({ capabilities: vi.fn(), enable: vi.fn() }));
vi.mock("@mydevstudio/services/notifications", () => ({
  notificationCapabilities: push.capabilities,
}));
vi.mock("@mydevstudio/services/notifications/client", () => ({
  NotificationClient: class {
    enablePush = push.enable;
  },
}));
const request = vi.fn();
const unsubscribe = vi.fn();
const registration = vi.fn();
const browser = { notifications: true, permission: "default", push: true, secure: true };
const configured = { configured: true, publicKey: "public" };
function response(data: unknown, status = 200) {
  return Response.json(data, { status });
}
async function click(name: string) {
  fireEvent.click(await screen.findByRole("button", { name }));
}
describe("Fitness push consent", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    push.capabilities.mockReturnValue(browser);
    registration.mockResolvedValue(null);
    unsubscribe.mockResolvedValue(true);
    vi.stubGlobal("navigator", { ...navigator, serviceWorker: { getRegistration: registration } });
    vi.stubGlobal("fetch", request);
    request.mockResolvedValueOnce(response(configured));
    push.enable.mockImplementation(async () => {
      registration.mockResolvedValue({
        pushManager: { getSubscription: async () => ({ endpoint, unsubscribe }) },
        scope: new URL(`${path}/`, location.origin).href,
      });
      return subscription;
    });
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("requests permission only on click and sends account-bound requests with no URL data", async () => {
    request
      .mockResolvedValueOnce(response({ ok: true }))
      .mockResolvedValueOnce(response({ sent: 1 }))
      .mockResolvedValueOnce(response({ ok: true }));
    render(<FitnessPush accountId="owner" />);
    await screen.findByRole("button", { name: "Enable on this device" });
    expect(push.enable).not.toHaveBeenCalled();
    await click("Enable on this device");
    expect(push.enable).toHaveBeenCalledOnce();
    await click("Send test");
    await screen.findByText(/Test sent/);
    await click("Disable on this device");
    await screen.findByRole("button", { name: "Enable on this device" });
    expect(unsubscribe).toHaveBeenCalledOnce();
    expect(
      request.mock.calls.map(([url, options]) => [
        url,
        options.method,
        options.headers["x-fitness-account"],
        options.body && JSON.parse(options.body),
      ]),
    ).toEqual([
      [path, "GET", "owner", undefined],
      [path, "POST", "owner", { subscription }],
      [`${path}/test`, "POST", "owner", { endpoint }],
      [path, "DELETE", "owner", { endpoint }],
    ]);
  });
  it("checks a browser subscription against the active owner and never removes a different account's device", async () => {
    await push.enable();
    request
      .mockResolvedValueOnce(response({ enabled: false }))
      .mockResolvedValueOnce(response({}, 403));
    render(<FitnessPush accountId="other" />);
    await click("Enable on this device");
    await screen.findByRole("alert");
    expect(JSON.parse(request.mock.calls[1]?.[1].body)).toEqual({ action: "status", endpoint });
    expect(screen.queryByRole("button", { name: "Send test" })).toBeNull();
    expect(unsubscribe).not.toHaveBeenCalled();
  });
  it("does not unsubscribe when the server rejects an outdated disable request", async () => {
    await push.enable();
    request
      .mockResolvedValueOnce(response({ enabled: true }))
      .mockResolvedValueOnce(response({}, 403));
    render(<FitnessPush accountId="owner" />);
    await click("Disable on this device");
    await screen.findByRole("alert");
    expect(unsubscribe).not.toHaveBeenCalled();
  });
  it("keeps a subscription created by another tab between the check and a rejected registration", async () => {
    request.mockResolvedValueOnce(response({ error: endpoint }, 403));
    render(<FitnessPush accountId="owner" />);
    await screen.findByRole("button", { name: "Enable on this device" });
    await push.enable();
    await click("Enable on this device");
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).not.toContain(endpoint);
    expect(unsubscribe).not.toHaveBeenCalled();
  });
  it("never enables push without server setup, permission or a supported device", async () => {
    request.mockReset().mockResolvedValueOnce(response({ configured: false, publicKey: null }));
    const view = render(<FitnessPush accountId="owner" />);
    await screen.findByText(/Push notifications aren’t set up/);
    push.capabilities.mockReturnValue({ ...browser, requiresHomeScreen: true });
    view.rerender(<FitnessPush accountId="next" />);
    await screen.findByText(/Home Screen/);
    push.capabilities.mockReturnValue({ ...browser, permission: "denied" });
    view.rerender(
      <LocaleProvider locale="tr">
        <FitnessPush accountId="last" />
      </LocaleProvider>,
    );
    await waitFor(() => expect(screen.getByText(/Tarayıcı/)).toBeTruthy());
    expect(push.enable).not.toHaveBeenCalled();
    expect(request).toHaveBeenCalledOnce();
  });
});
