import { BillingOverview } from "@mystudio/ui/billing";

import { type BillingSummary, premiumFeatureStatus } from "../../lib/billing/premium-status";

const planLabels: Record<BillingSummary["access"], string> = {
  active: "Pro is active",
  canceled: "Pro subscription canceled",
  expired: "Pro access has expired",
  free: "You are on Free",
  inactive: "Pro is inactive",
  past_due: "Payment needs attention",
  scheduled: "Pro access has not started yet",
};
const featureLabels = {
  disabled: "Visitor chat is switched off. Enable it below when you are ready.",
  exhausted: "No attempts remain for this period. Check your plan after the period ends.",
  main_portfolio: "The original portfolio assistant uses its own configuration and limits.",
  ready: "Ready to use. Availability is checked again for each request.",
  requires_pro: "An active Pro plan is required. Your free portfolio and CV remain available.",
  setup_required:
    "AI service setup is incomplete. Contact the site administrator, then refresh status.",
  unassigned: "Assign Pro to this portfolio using the button below.",
  unpublished: "Your portfolio is private. Publish it in the editor before visitors can use chat.",
};
export type AccountStatus = {
  billing: BillingSummary;
  aiConfigured: boolean;
  profile: { id: string; isPublic: boolean };
};
export function AccountOverview({ billing, aiConfigured, profile }: AccountStatus) {
  const features = (["studio_assistant", "portfolio_chat"] as const).map((feature) => {
    const label = feature === "studio_assistant" ? "Private editing assistant" : "Visitor chat";
    const status = premiumFeatureStatus(billing, profile, feature, aiConfigured);
    const value = billing.usage[feature];
    const max = billing.limits[feature];
    return {
      id: feature,
      label,
      status: featureLabels[status],
      usage:
        status === "main_portfolio"
          ? undefined
          : {
              description: `${value} / ${max} attempts used. ${Math.max(0, max - value)} remaining.`,
              label: `${label} usage`,
              max,
              value,
            },
    };
  });
  return (
    <BillingOverview
      details={
        <>
          {billing.access === "past_due" && (
            <p>Open Manage subscription to review your test payment method.</p>
          )}
          {billing.periodEnd && (
            <p>
              Access period ends:{" "}
              <time dateTime={billing.periodEnd}>
                {new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(
                  new Date(billing.periodEnd),
                )}
              </time>
              .
            </p>
          )}
          <p>
            Publication: {profile.isPublic ? "Public" : "Private"}. Assignment:{" "}
            {billing.assignedProfileId === profile.id
              ? "This portfolio"
              : "Not assigned to this portfolio"}
            .
          </p>
        </>
      }
      features={features}
      footer={
        <p>
          Failed or uncertain requests count as attempts. Refresh status after testing an assistant
          or returning from Stripe. Status checks do not send prompts, consume attempts or change
          your subscription.
        </p>
      }
      title={planLabels[billing.access]}
    />
  );
}
