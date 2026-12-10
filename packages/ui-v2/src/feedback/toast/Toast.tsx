import type { ComponentProps } from "react";

import { Feedback } from "../feedback";

export type ToastProps = Omit<ComponentProps<"div">, "title"> & {
  /** Visible message, announced when the toast appears. */
  message: string;
  /** Outcome of the action that produced the toast. */
  severity?: "info" | "success" | "error";
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void;
};

const types = { error: "danger", info: "info", success: "success" } as const;

/** A short, transient message shown as a toast. It is announced politely and can be dismissed. */
export function Toast({ message, severity = "info", onDismiss, ...props }: ToastProps) {
  return (
    <Feedback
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
