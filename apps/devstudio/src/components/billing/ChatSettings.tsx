import { useState } from "react";

import { type BillingAction, BillingActions } from "@mystudio/ui/billing";
import { Button } from "@mystudio/ui/button";

import { useAccountStatus } from "../../hooks/billing/useAccountStatus";
import type { BillingAccountActions, BillingAssign } from "../../types/billing/types";
import { AccountOverview, type AccountStatus } from "./AccountOverview";

export function ChatSettings({ assign, readProfile, readSummary }: BillingAccountActions) {
  const { data, error, loading, refresh } = useAccountStatus(readProfile, readSummary);
  return (
    <section
      aria-labelledby="portfolio-ai-settings-title"
      className="mt-7 border-t border-[var(--border)] pt-7"
    >
      <h2 className="mb-3 text-[22px] leading-[1.3] font-semibold" id="portfolio-ai-settings-title">
        Portfolio AI features
      </h2>
      <p>
        Assign Pro to your portfolio to use the private editing assistant. Visitor chat is a
        separate opt-in and uses only published portfolio information.
      </p>
      <Button disabled={loading} onClick={refresh} type="button" variant="subtle">
        Refresh status
      </Button>
      {loading && <p role="status">Loading plan and usage…</p>}
      {!loading && data && (
        <>
          <AccountOverview {...data} />
          <AssignmentControls assign={assign} data={data} refresh={refresh} />
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

function AssignmentControls({
  assign,
  data,
  refresh,
}: {
  assign: BillingAssign;
  data: AccountStatus;
  refresh: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, showError] = useState("");
  const { billing, profile } = data;
  const assigned = billing.assignedProfileId === profile.id;
  const enabled = assigned && billing.chatEnabled;
  async function configure(profileId: string | null, chatEnabled: boolean) {
    setBusy(true);
    showError("");
    try {
      const result = await assign({ chatEnabled, profileId });
      if (!result.ok) throw new Error("Unavailable");
      refresh();
    } catch {
      showError("Could not update AI settings. Refresh status before trying again.");
    } finally {
      setBusy(false);
    }
  }

  const actions: BillingAction[] = [
    {
      description:
        "Removing the assignment disables both premium assistants. It does not reset usage.",
      disabled: !assigned && billing.plan !== "pro",
      id: "assign",
      label: assigned ? "Remove Pro assignment" : "Use Pro for my portfolio",
      onClick: () => configure(assigned ? null : profile.id, false),
      variant: "subtle",
    },
  ];
  if (profile.id !== "main")
    actions.push({
      disabled: !enabled && billing.plan !== "pro",
      id: "chat",
      label: enabled ? "Disable portfolio AI chat" : "Enable portfolio AI chat",
      onClick: () => configure(billing.plan === "pro" ? profile.id : null, !enabled),
      variant: "subtle",
    });
  return <BillingActions actions={actions} busy={busy} error={error} />;
}
