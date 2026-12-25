"use client";

import type { ComponentProps } from "react";

import { cn } from "../../styles/cn";
import { Toast } from "./Toast";
import { useToast } from "./toast-context";

const types = { error: "danger", info: "info", success: "success", warning: "warning" } as const;

export type ToastViewportProps = Omit<ComponentProps<"div">, "children">;

/** Display a host-managed notification and delegate dismissal to the host. */
export function ToastViewport({ className, ...props }: ToastViewportProps) {
  const { toast: notification, close } = useToast();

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
          onClose={() => {
            close();
          }}
          presentation="toast"
          showClose
          title={notification.message}
          type={types[notification.severity]}
        />
      )}
    </div>
  );
}
