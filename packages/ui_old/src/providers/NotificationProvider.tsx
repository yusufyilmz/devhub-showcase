"use client";

import type React from "react";

import {
  NotificationProvider as NotificationStateProvider,
  useNotification,
} from "@shared/runtime/notifications";

import { SnackbarNotification } from "../feedback/notification";
import type { NotificationProviderProps } from "./types";

/** The v1 snackbar that draws the notification held in `@shared/runtime/notifications`. */
function SnackbarViewport() {
  const { close, notification } = useNotification();
  return <SnackbarNotification {...notification} onClose={close} />;
}

/** Notification state from runtime, drawn with the v1 snackbar. */
export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => (
  <NotificationStateProvider>
    {children}
    <SnackbarViewport />
  </NotificationStateProvider>
);
