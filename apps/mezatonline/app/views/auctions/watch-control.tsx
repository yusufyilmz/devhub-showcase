import type { AuctionWatchState } from "@shared/mezatonline-lib/repositories/marketplace-saves";

import type { Locale, Messages } from "@mezatonline/i18n";

import {
  type MarketplaceSaveAction,
  MarketplaceSaveForm,
} from "../marketplace/marketplace-save-form";

export function AuctionWatchControl({
  action,
  labels,
  locale,
  lot,
  watch,
}: {
  action: MarketplaceSaveAction;
  labels: Messages["marketplaceSaves"]["watch"];
  locale: Locale;
  lot: string;
  watch: AuctionWatchState;
}) {
  return (
    <div className="grid justify-items-start gap-2">
      <MarketplaceSaveForm
        action={action}
        enabled={!watch.active}
        kind="watch"
        label={watch.active ? labels.remove : labels.add}
        locale={locale}
        lot={lot}
        target={watch.target}
      />
      <p className="max-w-prose text-sm text-muted-foreground">{labels.hint}</p>
    </div>
  );
}
