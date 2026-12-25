"use client";

import { createContext, useContext } from "react";

import type { ProfileActionResult, ProfileSaveInput } from "@internal/assistant/studio/ui";
import type {
  GoogleProfileReview,
  ProfileHistoryListResult,
  ProfileHistoryReadResult,
  PublicationChangeResult,
  PublicationStatusResult,
} from "@internal/types";
import type { GoogleProfileCategory } from "@mystudio/services/auth/providers";

export type PublicationChangeInput = {
  publish: boolean;
  revision: number;
  password?: string;
};

export type GoogleSetupActionResult =
  | { ok: true; clientId: string | null; enabled: boolean }
  | { ok: false; error: string; status: number };

export type GoogleImportActionResult =
  | { ok: true; review: GoogleProfileReview }
  | { ok: false; error: string; status: number };

export type CvImportStatusActionResult =
  | { ok: true; enabled: boolean }
  | { ok: false; error: string; status: number };

export type CvImportExtractActionResult =
  | { ok: true; result: unknown }
  | { ok: false; error: string; status: number };

export type ScheduleChangeInput =
  | { kind: "create"; revision: number; runAt: string; timezone: string }
  | { kind: "cancel"; scheduleId: string };

export type ScheduleActionResult =
  | { ok: true; result: unknown }
  | { ok: false; error: string; status: number };

/**
 * Server-backed publication and revision-history operations supplied by the app. `managedId` is
 * only a lookup key; the app's service re-checks manager access for every call.
 */
export type PortfolioActions = {
  schedule: {
    load: (managedId?: string) => Promise<ScheduleActionResult>;
    change: (
      managedId: string | undefined,
      input: ScheduleChangeInput,
    ) => Promise<ScheduleActionResult>;
  };
  cvImport: {
    status: () => Promise<CvImportStatusActionResult>;
    extract: (form: FormData) => Promise<CvImportExtractActionResult>;
  };
  google: {
    setup: () => Promise<GoogleSetupActionResult>;
    importProfile: (input: {
      categories: GoogleProfileCategory[];
      token: string;
    }) => Promise<GoogleImportActionResult>;
  };
  profile: {
    save: (managedId: string | undefined, input: ProfileSaveInput) => Promise<ProfileActionResult>;
    knowledge: (managedId?: string) => Promise<ProfileActionResult>;
  };
  publication: {
    load: (managedId?: string) => Promise<PublicationStatusResult>;
    change: (
      managedId: string | undefined,
      input: PublicationChangeInput,
    ) => Promise<PublicationChangeResult>;
  };
  history: {
    list: (managedId?: string) => Promise<ProfileHistoryListResult>;
    read: (revision: number, managedId?: string) => Promise<ProfileHistoryReadResult>;
  };
};

export const PortfolioActionsContext = createContext<PortfolioActions | null>(null);

export function usePortfolioActions(): PortfolioActions {
  const actions = useContext(PortfolioActionsContext);
  if (!actions)
    throw new Error("PortfolioActionsProvider is required for publication and revision history.");
  return actions;
}
