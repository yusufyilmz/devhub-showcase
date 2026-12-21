"use client";

import type { ReactNode } from "react";

import { BillingPanel } from "@mydevstudio/ui/billing";

import type { BillingAccountActions, BillingRequest } from "../types/types";
import { BillingControls } from "./billing-controls";
import { ChatSettings } from "./chat-settings";
import { StudioPlanDetails } from "./plan-details";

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
    <main
      className="mx-auto mt-10 mb-20 w-[min(960px,calc(100%_-_40px))] text-sm leading-[1.65] text-[var(--foreground)]"
      id="admin-content"
    >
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
    </main>
  );
}
