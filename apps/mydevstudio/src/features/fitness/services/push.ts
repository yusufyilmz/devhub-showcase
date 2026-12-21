import { notificationCapabilities } from "@mydevstudio/services/notifications";
import { NotificationClient } from "@mydevstudio/services/notifications/client";

const path = "/studio/fitness/notifications";
const scope = `${path}/`;
export type PushState =
  | "blocked"
  | "install"
  | "off"
  | "on"
  | "unconfigured"
  | "unsupported"
  | "paused";

// getRegistration can return a parent worker. A different app's device must never be reused.
async function subscription() {
  const registration = await navigator.serviceWorker.getRegistration(scope);
  if (registration?.scope !== new URL(scope, location.origin).href) return null;
  return registration.pushManager.getSubscription();
}

function browserIssue() {
  const browser = notificationCapabilities();
  if (browser.requiresHomeScreen) return "install";
  if (!browser.secure || !browser.push || !browser.notifications) return "unsupported";
  if (browser.permission === "denied") return "blocked";
  return undefined;
}

export function fitnessPushDevice(accountId: string) {
  let publicKey: string | undefined;
  let endpoint: string | undefined;
  async function send(method: "GET" | "POST" | "DELETE", body?: unknown, test = false) {
    const response = await fetch(test ? `${path}/test` : path, {
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", "x-fitness-account": accountId },
      method,
      redirect: "error",
    });
    if (!response.ok) throw new Error("Device request failed");
    return response.json();
  }
  async function check(): Promise<PushState> {
    const issue = browserIssue();
    if (issue) return issue;
    const config = await send("GET");
    publicKey =
      config.configured && typeof config.publicKey === "string" ? config.publicKey : undefined;
    endpoint = (await subscription())?.endpoint;
    if (endpoint) {
      const { enabled } = await send("POST", { action: "status", endpoint });
      if (enabled === true) return publicKey ? "on" : "paused";
    }
    return publicKey ? "off" : "unconfigured";
  }
  async function enable(): Promise<PushState> {
    const client = new NotificationClient({
      applicationServerKey: publicKey,
      scope,
      workerUrl: `${scope}worker.js`,
    });
    // Permission prompts must start directly from this click, before a network round trip.
    const record = await client.enablePush();
    // A different tab may already own this subscription. Only an owner-confirmed DELETE can revoke it.
    const { ok } = await send("POST", { subscription: record });
    if (!ok) throw new Error("Device not registered");
    endpoint = record.endpoint;
    return "on";
  }
  async function disable(): Promise<PushState> {
    const current = await subscription();
    if (!current || current.endpoint !== endpoint) throw new Error("Device changed");
    const { ok } = await send("DELETE", { endpoint });
    if (!ok || !(await current.unsubscribe())) throw new Error("Could not disable this device");
    endpoint = undefined;
    return publicKey ? "off" : "unconfigured";
  }
  async function test(): Promise<PushState> {
    if (!endpoint) throw new Error("No device");
    const { sent } = await send("POST", { endpoint }, true);
    if (!(sent > 0)) throw new Error("Test failed");
    return "on";
  }
  return { check, disable, enable, test };
}

export type FitnessPushDevice = ReturnType<typeof fitnessPushDevice>;
