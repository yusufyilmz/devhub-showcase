import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { ViewEmptyState } from "../../components/view-empty-state";
import { ShellLayout } from "../../layout/page/shell-layout";
import { type ItemReviewEntry, ItemReviewQueue } from "./item-review-queue";
import { ReviewNavigation } from "./review-navigation";

export function ItemReviewPage({
  decideItem,
  canReviewBusiness,
  decisionFailed,
  decisionSaved,
  error,
  items,
  locale,
  lot,
  messages,
}: {
  decideItem: (formData: FormData) => Promise<void>;
  canReviewBusiness: boolean;
  decisionFailed: boolean;
  decisionSaved: boolean;
  error: boolean;
  items: ItemReviewEntry[] | null;
  locale: Locale;
  lot: string;
  messages: Messages;
}) {
  const labels = messages.itemReview;

  return (
    <ShellLayout title={labels.title}>
      <ReviewNavigation
        canReviewBusiness={canReviewBusiness}
        canReviewCatalog
        current="item-review"
        locale={locale}
        lot={lot}
        messages={messages}
      />
      {decisionFailed ? (
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{labels.decisionFailed}</span>
          <a className="underline" href={`/${locale}/admin/item-review?lot=${lot}`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      ) : null}
      {decisionSaved ? <Banner variant="success">{labels.decisionSaved}</Banner> : null}
      {error ? (
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{labels.loadFailed}</span>
          <a className="underline" href={`/${locale}/admin/item-review?lot=${lot}`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      ) : null}
      {items?.length === 0 ? <ViewEmptyState title={labels.empty} /> : null}
      {items && items.length > 0 ? (
        <ItemReviewQueue
          decideItem={decideItem}
          items={items}
          locale={locale}
          lot={lot}
          messages={messages}
        />
      ) : null}
    </ShellLayout>
  );
}
