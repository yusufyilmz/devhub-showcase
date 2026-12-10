import type { ReactNode } from "react";

import { cn } from "cn";

import { Feedback } from "../../feedback/feedback";

export type DraftRecoveryState =
  | "saved"
  | "checking"
  | "ready"
  | "pending"
  | "saving"
  | "failed"
  | "conflict"
  | "found";
const tones = {
  checking: "info",
  conflict: "warning",
  failed: "danger",
  found: "info",
  pending: "warning",
  ready: "info",
  saved: "success",
  saving: "info",
} as const;

export type DraftRecoveryProps = {
  title: string;
  state: DraftRecoveryState;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function DraftRecovery({
  title,
  state,
  description,
  actions,
  className,
}: DraftRecoveryProps) {
  return (
    <div
      className={cn("grid min-w-0 gap-s", className)}
      data-slot="draft-recovery"
      data-state={state}
    >
      <Feedback description={description} title={title} type={tones[state]} />
      {actions && <div className="flex flex-wrap gap-s">{actions}</div>}
    </div>
  );
}
