import type { PortfolioProfile, PortfolioType } from "@internal/types";

export type SetupStep = "template" | "details" | "review" | "done";
export type RecoveryValue = {
  profession?: PortfolioType;
  profile: PortfolioProfile;
  username: string;
  isPublic: boolean;
  tab: string;
  step: SetupStep;
  setupPosition?: { stage: number; section: number };
};
export type RecoveryRecord = { version: 1; revision: number; at: number; value: RecoveryValue };
export type RecoveryOptions = {
  storageKey: string;
  revision: number;
  value: RecoveryValue;
  dirty: boolean;
  onRestore: (value: RecoveryValue) => void;
};
