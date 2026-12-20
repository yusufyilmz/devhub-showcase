"use client";

import { type ReactNode, useCallback, useMemo, useState } from "react";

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

  const show = useCallback((severity: NotificationType) => {
    return (message: string) => setNotification({ message, open: true, severity });
  }, []);
  const close = useCallback(() => setNotification((prev) => ({ ...prev, open: false })), []);

  const value = useMemo<NotificationContextProps>(
    () => ({
      close,
      notification,
      showError: show("error"),
      showInfo: show("info"),
      showSuccess: show("success"),
      showWarning: show("warning"),
    }),
    [close, notification, show],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
