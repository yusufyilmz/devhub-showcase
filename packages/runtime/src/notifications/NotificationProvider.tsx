"use client";

import { type ReactNode, useMemo, useState } from "react";

import {
  NotificationContext,
  type NotificationContextProps,
  type NotificationType,
} from "./NotificationContext";

/**
 * Holds the current notification and the show/close actions. It draws nothing:
 * place a viewport (for example `NotificationViewport` from `@mydevstudio/ui`) inside it.
 */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notification, setNotification] = useState<NotificationContextProps["notification"]>({
    message: "",
    open: false,
    severity: "success",
  });

  // The actions must keep their identity across notification changes: request hooks list
  // them as effect dependencies, so a new callback per notification loops forever.
  const actions = useMemo(() => {
    const show = (severity: NotificationType) => (message: string) =>
      setNotification({ message, open: true, severity });
    return {
      close: () => setNotification((prev) => ({ ...prev, open: false })),
      showError: show("error"),
      showInfo: show("info"),
      showSuccess: show("success"),
      showWarning: show("warning"),
    };
  }, []);

  const value = useMemo<NotificationContextProps>(
    () => ({ ...actions, notification }),
    [actions, notification],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
