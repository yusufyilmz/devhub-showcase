import { redirect } from "next/navigation";

import { requireConfirmedUser } from "@mystudio/services/auth";
import { createClient as createServerClient } from "@mystudio/services/auth/server";
import { StudioPageHeading } from "@mystudio/ui/studio";

import { env } from "@/env";
import { BillingSettings } from "@/features/billing/components/billing-settings";

import { assignBillingProfileAction, readBillingSummaryAction } from "./account-actions";
import { readBillingProfileAction } from "./actions";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  try {
    await requireConfirmedUser(await createServerClient(env));
  } catch {
    redirect("/login");
  }
  const returned = (await searchParams).checkout === "returned";
  return (
    <BillingSettings
      assignAction={assignBillingProfileAction}
      heading={
        <StudioPageHeading
          description="Review your plan and usage. Pro adds optional visitor chat and private editing proposals."
          eyebrow="Account and billing"
          title="Subscription settings"
        />
      }
      readProfileAction={readBillingProfileAction}
      readSummaryAction={readBillingSummaryAction}
      returned={returned}
    />
  );
}
