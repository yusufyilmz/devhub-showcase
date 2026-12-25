import { useCallback, useEffect, useRef, useState } from "react";

import type { AccountStatus } from "../../components/billing/AccountOverview";
import { billingResponseSchema, profileStatusSchema } from "../../lib/billing/premium-status";
import type { BillingSummaryRead, ProfileStatusRead } from "../../types/billing/types";

export function useAccountStatus(readProfile: ProfileStatusRead, readSummary: BillingSummaryRead) {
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
        const parsed = billingResponseSchema.parse(billing.summary);
        if (!controller.signal.aborted)
          setData({
            aiConfigured: parsed.aiConfigured,
            billing: parsed,
            profile: profileStatusSchema.parse(profile.profile),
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
  }, [readProfile, readSummary]);
  useEffect(() => {
    refresh();
    return () => current.current?.abort();
  }, [refresh]);
  return { data, error, loading, refresh };
}
