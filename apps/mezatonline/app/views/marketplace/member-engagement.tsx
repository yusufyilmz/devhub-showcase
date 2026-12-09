import type { MarketplaceEngagement } from "@shared/mezatonline-lib/repositories/marketplace-saves";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { type MarketplaceSaveAction, MarketplaceSaveForm } from "./marketplace-save-form";

export type MemberEngagementProps = {
  action: MarketplaceSaveAction;
  error?: string;
  state: MarketplaceEngagement | null;
};

export function MemberEngagement({
  action,
  error,
  kind,
  labels,
  locale,
  lot,
  state,
}: MemberEngagementProps & {
  kind: "item" | "seller";
  labels: Messages["marketplaceSaves"];
  locale: Locale;
  lot: string;
}) {
  const countLabel = kind === "seller" ? labels.followerCount : labels.likeCount;
  return (
    <div className="grid justify-items-start gap-2">
      {error && (
        <Banner role="alert" variant="destructive">
          {error}
        </Banner>
      )}
      {state && (
        <p className="text-sm tabular-nums">
          {countLabel.replace("{count}", state.total.toLocaleString(locale))}
        </p>
      )}
      {state?.control_target && (
        <MarketplaceSaveForm
          action={action}
          enabled={!state.active}
          kind={kind}
          label={state.active ? labels[kind].remove : labels[kind].add}
          locale={locale}
          lot={lot}
          target={state.control_target}
        />
      )}
    </div>
  );
}
