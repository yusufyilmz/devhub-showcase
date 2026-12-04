"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { z } from "zod";

import type { AccountStatus } from "../components/account-overview";
import { billingSummarySchema } from "../schemas/premium-status";
import type { BillingRequest } from "../types";

export const defaultBillingRequest: BillingRequest = (input, init) => fetch(input, init);

/** Id and visibility of the owner's profile, supplied by the app as a server-backed read. */
export type ProfileStatusRead = () => Promise<
  | { ok: true; profile: { id: string; isPublic: boolean } }
  | { ok: false; error: string; status: number }
>;

/** Reads the owner's billing summary; the app supplies it from a server action. */
export type BillingSummaryRead = () => Promise<
  { ok: true; summary: unknown } | { ok: false; error: string }
>;

/** Assigns Pro to one of the owner's profiles; the app supplies it from a server action. */
export type BillingAssign = (input: {
  profileId: string | null;
  chatEnabled: boolean;
}) => Promise<{ ok: true } | { ok: false; error: string }>;

const BillingContext = createContext<BillingRequest | null>(null);
const ProfileStatusContext = createContext<ProfileStatusRead | null>(null);
const SummaryContext = createContext<BillingSummaryRead | null>(null);
const AssignContext = createContext<BillingAssign | null>(null);

export function BillingProvider({
  children,
  assign,
  readProfile,
  readSummary,
  request,
}: {
  children: React.ReactNode;
  assign?: BillingAssign;
  readProfile?: ProfileStatusRead;
  readSummary?: BillingSummaryRead;
  request?: BillingRequest;
}) {
  const value = useMemo(() => request ?? defaultBillingRequest, [request]);
  return (
    <BillingContext.Provider value={value}>
      <ProfileStatusContext.Provider value={readProfile ?? null}>
        <SummaryContext.Provider value={readSummary ?? null}>
          <AssignContext.Provider value={assign ?? null}>{children}</AssignContext.Provider>
        </SummaryContext.Provider>
      </ProfileStatusContext.Provider>
    </BillingContext.Provider>
  );
}

export function useBillingRequest(): BillingRequest {
  const request = useContext(BillingContext);
  return request ?? defaultBillingRequest;
}

function useProfileStatusRead(): ProfileStatusRead {
  const read = useContext(ProfileStatusContext);
  return read ?? (() => Promise.reject(new Error("Profile status is not configured.")));
}

function useSummaryRead(): BillingSummaryRead {
  const read = useContext(SummaryContext);
  return read ?? (() => Promise.reject(new Error("Billing summary is not configured.")));
}

/** Saves the owner's assignment through the app-supplied action. */
export function useAssignBilling(): BillingAssign {
  const assign = useContext(AssignContext);
  return (
    assign ?? (async () => ({ error: "Billing assignment is not configured.", ok: false as const }))
  );
}

const billingResponse = billingSummarySchema.extend({ aiConfigured: z.boolean() });
const profileResponse = z.object({ id: z.string().min(1), isPublic: z.boolean() });

export function useAccountStatus() {
  const readSummary = useSummaryRead();
  const readProfile = useProfileStatusRead();
  const [data, setData] = useState<AccountStatus | null>(null);
  const [error, showError] = useState("");
  const [loading, setLoading] = useState(true);
  const current = useRef<AbortController | null>(null);
  const refresh = useCallback(() => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setLoading(true);
    showError("");
    Promise.all([readProfile(), readSummary()])
      .then(([profile, billing]) => {
        if (!profile.ok || !billing.ok) throw new Error("Unavailable");
        const parsed = billingResponse.parse(billing.summary);
        if (!controller.signal.aborted)
          setData({
            aiConfigured: parsed.aiConfigured,
            billing: parsed,
            profile: profileResponse.parse(profile.profile),
          });
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setData(null);
        showError(
          "Could not load your plan and usage. Refresh status to retry. If this continues, contact the site administrator.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return controller;
  }, [readProfile, readSummary]);
  useEffect(() => {
    const controller = refresh();
    return () => controller.abort();
  }, [refresh]);
  return { data, error, loading, refresh };
}
