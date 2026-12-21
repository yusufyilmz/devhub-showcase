"use client";
import { useEffect, useMemo, useRef, useState } from "react";

import { notificationCapabilities } from "@mydevstudio/services/notifications";
import {
  capturePwaInstall,
  NotificationClient,
  requestWebNotificationPermission,
} from "@mydevstudio/services/notifications/client";
import { NotificationPreferences } from "@mydevstudio/ui/notification-preferences";

type Props = {
  busy: boolean;
  publicKey: string | null;
  change: (command: object) => Promise<object>;
};

export function JobNotifications({ busy, publicKey, change }: Props) {
  const worker = useMemo(
    () =>
      new NotificationClient({
        applicationServerKey: publicKey ?? undefined,
        scope: "/jobs-push/",
        workerUrl: "/jobs-push/worker.js",
      }),
    [publicKey],
  );
  const [capabilities, setCapabilities] = useState<ReturnType<typeof notificationCapabilities>>();
  const [enabled, setEnabled] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const install = useRef<ReturnType<typeof capturePwaInstall> | null>(null);
  useEffect(() => {
    let active = true;
    const refresh = () => setCapabilities(notificationCapabilities());
    install.current = capturePwaInstall(setCanInstall);
    window.addEventListener("focus", refresh);
    worker
      .subscription()
      .then(async (subscription) => {
        const status =
          active && publicKey && subscription
            ? await change({ action: "pushStatus", endpoint: subscription.endpoint })
            : {};
        if (active) setEnabled("registered" in status && status.registered === true);
      })
      .catch(() => {
        /* The user can retry registration with Enable. */
        if (active) setEnabled(false);
      })
      .finally(() => {
        if (active) refresh();
      });
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
      install.current?.dispose();
      install.current = null;
    };
  }, [change, publicKey, worker]);

  if (!capabilities) return <p role="status">Checking browser alerts…</p>;
  return (
    <NotificationPreferences
      canInstall={canInstall}
      configured={Boolean(publicKey)}
      disabled={busy}
      enabled={enabled}
      installed={capabilities.installed}
      liveStatus="In-app alerts are available in Discover."
      onAllowForeground={async () => {
        const permission = await requestWebNotificationPermission();
        setCapabilities(notificationCapabilities());
        if (permission !== "granted") throw new Error("Permission was not granted.");
      }}
      onDisable={async () => {
        const subscription = await worker.subscription();
        if (subscription) await change({ action: "unsubscribe", endpoint: subscription.endpoint });
        setEnabled(false);
        await worker.disablePush();
      }}
      onEnable={async () => {
        try {
          const subscription = await worker.enablePush();
          await change({ action: "subscribe", subscription });
          setEnabled(true);
        } finally {
          setCapabilities(notificationCapabilities());
        }
      }}
      onInstall={async () => install.current?.install() ?? "unavailable"}
      onTest={async () => {
        const sent = await worker.show({
          body: "This is a test notification on this device.",
          id: crypto.randomUUID(),
          title: "Job Hunter",
          url: "/studio/jobs?tab=settings",
        });
        if (!sent) throw new Error("Test notification unavailable.");
      }}
      permission={capabilities.permission}
      requiresHomeScreen={capabilities.requiresHomeScreen}
      supported={capabilities.notifications && capabilities.secure && capabilities.push}
    />
  );
}
