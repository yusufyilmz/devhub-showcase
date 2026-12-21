"use client";

import { useNotification } from "@internal/runtime/notifications";
import { NotificationViewport } from "@mydevstudio/ui/toast";

export function StudioNotifications() {
  const { notification, close } = useNotification();
  return <NotificationViewport notification={notification} onDismiss={close} />;
}
