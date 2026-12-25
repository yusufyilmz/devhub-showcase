import { useState } from "react";

import { urls } from "@internal/config/urls";
import { billingDestination, billingErrorMessage } from "@mystudio/services/billing";
import { BillingActions } from "@mystudio/ui/billing";

import { billingMessages } from "../../config/messages";
import { type BillingRequest, defaultBillingRequest } from "../../types/billing/types";

export function BillingControls({ request = defaultBillingRequest }: { request?: BillingRequest }) {
  const [busy, setBusy] = useState(false);
  const [error, showError] = useState("");
  async function open(action: "checkout" | "portal") {
    setBusy(true);
    showError("");
    try {
      const response = await request(urls.billing.action(action), { method: "POST" });
      const data = await response.json();
      if (!response.ok) {
        showError(billingErrorMessage(data.code, billingMessages));
        setBusy(false);
        return;
      }
      window.location.assign(billingDestination(data.url));
    } catch {
      showError(billingMessages.unavailable);
      setBusy(false);
    }
  }

  return (
    <BillingActions
      actions={[
        { id: "checkout", label: "Try Pro checkout", onClick: () => open("checkout") },
        {
          id: "portal",
          label: "Manage subscription",
          onClick: () => open("portal"),
          variant: "subtle",
        },
      ]}
      busy={busy}
      error={error}
      errorLabel="Billing error"
    />
  );
}
