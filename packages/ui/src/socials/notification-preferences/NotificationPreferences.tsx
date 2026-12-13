"use client";
import { useState } from "react";

import { Bell, BellOff, BellPlus, BellRing, Download, Volume2 } from "lucide-react";

import { Button } from "../../actions/button";
import { Alert } from "../../feedback/alert";
import type { NotificationPreferencesProps } from "./types";

function guidance(props: NotificationPreferencesProps) {
  if (props.requiresHomeScreen)
    return "On iPhone or iPad, open the browser’s Share menu, choose Add to Home Screen, and open the installed app. Then enable notifications here.";
  if (props.permission === "denied")
    return "Notifications are blocked. Allow notifications in your browser settings, then try again.";
  if (!props.supported) return "Browser push is unavailable on this device.";
  if (!props.configured) return "Background notifications have not been configured yet.";
  return undefined;
}

const success = {
  allow: "Open-app reminders allowed on this device.",
  disable: "Notifications disabled on this device.",
  enable: "Notifications enabled on this device.",
  install: "Installation prompt opened.",
  test: "Test sent. Check this device for the notification.",
};
type Action = keyof typeof success;

/** The host supplies device state and rejects actions that did not complete. */
export function NotificationPreferences(props: NotificationPreferencesProps) {
  const [pending, setPending] = useState<Action>();
  const [feedback, setFeedback] = useState<{ failed: boolean; title: string }>();
  const help = guidance(props);
  const busy = Boolean(props.disabled || pending);
  async function run(action: Action, task: () => Promise<unknown>) {
    if (busy) return;
    setFeedback(undefined);
    setPending(action);
    try {
      const result = await task();
      if (action === "install" && result === "dismissed") return;
      if (result === false || result === "unavailable") throw new Error();
      setFeedback({ failed: false, title: success[action] });
    } catch {
      setFeedback({ failed: true, title: "Could not complete the request. Please try again." });
    } finally {
      setPending(undefined);
    }
  }
  const foreground = props.onAllowForeground;
  return (
    <section
      aria-label="Notifications on this device"
      className="grid w-full max-w-[440px] gap-md rounded-xl border border-border bg-card p-md text-sm text-card-foreground"
      data-slot="notification-preferences"
    >
      <header className="flex items-start gap-sm">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
          <Bell aria-hidden="true" className="size-5" />
        </span>
        <div className="grid gap-xs">
          <h3 className="text-base font-semibold">Notifications on this device</h3>
          <p className="text-muted-foreground">{props.liveStatus}</p>
        </div>
      </header>
      <div className="grid gap-xs text-muted-foreground">
        {help && <p>{help}</p>}
        <p>
          Browser permission: {props.permission}.{" "}
          {props.enabled ? "This device is subscribed." : "This device is not subscribed."}
        </p>
      </div>
      {feedback && (
        <Alert title={feedback.title} variant={feedback.failed ? "destructive" : "default"} />
      )}
      <div
        aria-busy={Boolean(pending)}
        className="grid gap-xs border-t border-border pt-md [&>button]:h-auto [&>button]:min-h-10 [&>button]:whitespace-normal"
      >
        {props.canInstall && !props.installed && (
          <Button
            disabled={busy}
            loading={pending === "install"}
            onClick={() => run("install", props.onInstall)}
            variant="outline"
          >
            <Download aria-hidden="true" />
            Install app
          </Button>
        )}
        {foreground && props.permission === "default" && (
          <Button
            disabled={busy || props.requiresHomeScreen}
            loading={pending === "allow"}
            onClick={() => run("allow", foreground)}
            variant="outline"
          >
            <Volume2 aria-hidden="true" />
            Allow open-app reminders
          </Button>
        )}
        <Button
          disabled={busy || Boolean(help) || props.enabled || props.permission === "unsupported"}
          loading={pending === "enable"}
          loadingLabel="Enabling notifications…"
          onClick={() => run("enable", props.onEnable)}
          variant="outline"
        >
          <BellPlus aria-hidden="true" />
          Enable notifications on this device
        </Button>
        <Button
          disabled={
            busy ||
            !props.enabled ||
            !props.supported ||
            props.permission !== "granted" ||
            props.requiresHomeScreen
          }
          loading={pending === "test"}
          onClick={() => run("test", props.onTest)}
          variant="outline"
        >
          <BellRing aria-hidden="true" />
          Send test notification
        </Button>
        <Button
          disabled={busy || !props.enabled}
          loading={pending === "disable"}
          onClick={() => run("disable", props.onDisable)}
          variant="outline"
        >
          <BellOff aria-hidden="true" />
          Disable this device
        </Button>
      </div>
    </section>
  );
}
