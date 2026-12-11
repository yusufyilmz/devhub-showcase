import type { ComponentProps } from "react";

import { cn } from "cn";

import { Feedback } from "../feedback";

export type ToastProps = Omit<ComponentProps<"div">, "title"> & {
  /** Visible message, announced when the toast appears. */
  message: string;
  /** Outcome of the action that produced the toast. */
  severity?: "info" | "success" | "warning" | "error";
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void;
};

const types = { error: "danger", info: "info", success: "success", warning: "warning" } as const;

/** A short, transient message shown as a toast. It is announced politely and can be dismissed. */
export function Toast({ message, severity = "info", onDismiss, className, ...props }: ToastProps) {
  return (
    <Feedback
      className={cn(
        "items-center py-[3px] pr-[6px] shadow-md [&_[data-slot=feedback-icon]]:size-4 [&_[data-slot=feedback-icon]]:bg-transparent [&_[data-slot=feedback-title]]:font-normal",
        className,
      )}
      onClose={onDismiss}
      presentation="toast"
      showClose={Boolean(onDismiss)}
      showDescription={false}
      title={message}
      type={types[severity]}
      {...props}
    />
  );
}
