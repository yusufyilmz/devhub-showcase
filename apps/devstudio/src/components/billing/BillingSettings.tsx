"use client";

import type { ReactNode } from "react";

import { BillingPanel } from "@mystudio/ui/billing";
import { StudioPage } from "@mystudio/ui/studio";

import type { BillingAccountActions, BillingRequest } from "../../types/billing/types";
import { BillingControls } from "./BillingControls";
import { ChatSettings } from "./ChatSettings";
import { StudioPlanDetails } from "./PlanDetails";

export function BillingSettings({
  assignAction,
  heading,
  readProfileAction,
  readSummaryAction,
  requestAction,
  returned = false,
}: {
  assignAction: BillingAccountActions["assign"];
  heading: ReactNode;
  readProfileAction: BillingAccountActions["readProfile"];
  readSummaryAction: BillingAccountActions["readSummary"];
  requestAction?: BillingRequest;
  returned?: boolean;
}) {
  return (
    <StudioPage className="text-sm leading-[1.65]">
      {heading}
      <BillingPanel>
        <p>Stripe test environment. Use test cards for checkout.</p>
        <p>
          Checkout displays the configured monthly test price. AI allowances count reserved
          attempts, including failed or uncertain provider requests.
        </p>
        <StudioPlanDetails request={requestAction} />
        {returned && (
          <p role="status">
            You returned from Stripe checkout. The plan below reflects confirmed account access;
            returning here does not activate Pro. If your new subscription is not shown yet, wait a
            moment and use Refresh status. Subscription updates arrive through Stripe confirmation.
          </p>
        )}
        <BillingControls request={requestAction} />
        <ChatSettings
          assign={assignAction}
          readProfile={readProfileAction}
          readSummary={readSummaryAction}
        />
        <a className="text-[var(--primary)] underline-offset-4" href="/studio">
          Back to your portfolio
        </a>
      </BillingPanel>
    </StudioPage>
  );
}
