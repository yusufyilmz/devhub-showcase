"use client";

import type { ComponentProps } from "react";

import { cn } from "cn";

import { useNotification } from "@shared/runtime/notifications";

import { Toast } from "./Toast";

export type NotificationViewportProps = Omit<ComponentProps<"div">, "children">;

/**
 * Draws the notification held by `NotificationProvider` from `@shared/runtime/notifications`
 * as a toast pinned to the bottom of the screen. Place it inside that provider.
 */
export function NotificationViewport({ className, ...props }: NotificationViewportProps) {
  const { close, notification } = useNotification();
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-[130] flex justify-center p-(--spacing-md) [&>*]:pointer-events-auto",
        className,
      )}
      data-slot="notification-viewport"
      {...props}
    >
      {notification.open && (
        <Toast
          className="motion-reveal"
          message={notification.message}
          onDismiss={close}
          severity={notification.severity}
        />
      )}
    </div>
  );
}
