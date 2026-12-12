import { redirect } from "next/navigation";

import { requireConfirmedUser } from "@shared/auth";
import { createClient as createServerClient } from "@shared/auth/server";
import { BillingSettings } from "@shared/billing/components";
import { StudioHeading } from "@shared/ui_old/portfolio";

import { readBillingProfileAction } from "./actions";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  try {
    await requireConfirmedUser(await createServerClient());
  } catch {
    redirect("/login");
  }
  const returned = (await searchParams).checkout === "returned";
  return (
    <BillingSettings
      heading={
        <StudioHeading
          description="Review your plan and usage. Pro adds optional visitor chat and private editing proposals."
          eyebrow="Account and billing"
          title="Subscription settings"
        />
      }
      readProfile={readBillingProfileAction}
      returned={returned}
    />
  );
}
