export type RecoveryStatus = "checking" | "idle" | "pending" | "saving" | "saved" | "failed";

export type DraftRecoveryState = {
  status: RecoveryStatus;
  candidate: { at: number; value: unknown } | null;
  stale: boolean;
  discard: () => void;
  retry: () => void;
  restore: () => void;
};
export type DraftRecoveryProps = { recovery: DraftRecoveryState; disabled?: boolean };
