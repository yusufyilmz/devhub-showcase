"use client";

import type { ComponentProps } from "react";

import { useNotification } from "@shared/runtime/notifications";
import { cn } from "@shared/theme/cn";

import { Toast } from "./Toast";

const types = { error: "danger", info: "info", success: "success", warning: "warning" } as const;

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
        "pointer-events-none fixed inset-x-0 bottom-0 z-[130] flex justify-center p-md [&>*]:pointer-events-auto",
        className,
      )}
      data-slot="notification-viewport"
      {...props}
    >
      {notification.open && (
        <Toast
          className="motion-reveal max-w-md"
          onClose={close}
          presentation="toast"
          showClose
          title={notification.message}
          type={types[notification.severity]}
        />
      )}
    </div>
  );
}
