import type { PendingSellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { ViewEmptyState } from "../../components/view-empty-state";
import { ShellLayout } from "../../layout/page/shell-layout";
import { MarketplaceTrustForm } from "./marketplace-trust-form";
import { ReviewNavigation } from "./review-navigation";
import { SellerReviewQueue } from "./seller-review-queue";

type ReviewSeller = (formData: FormData) => Promise<void>;

export function SellerReviewPage({
  applications,
  canReviewCatalog,
  decisionFailed,
  decisionSaved,
  error,
  locale,
  lot,
  messages,
  reviewSeller,
  trust,
}: {
  applications: PendingSellerApplication[] | null;
  canReviewCatalog: boolean;
  decisionFailed: boolean;
  decisionSaved: boolean;
  error: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  reviewSeller: ReviewSeller;
  trust?: { action: (form: FormData) => Promise<void>; notice?: string };
}) {
  const labels = messages.sellerReview;

  return (
    <ShellLayout description={labels.verificationLead} title={labels.title}>
      <ReviewNavigation
        canReviewBusiness
        canReviewCatalog={canReviewCatalog}
        current="seller-review"
        locale={locale}
        lot={lot}
        messages={messages}
      />
      {decisionSaved ? <Banner variant="success">{labels.decisionSaved}</Banner> : null}
      {decisionFailed ? (
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{labels.decisionFailed}</span>
          <a className="underline" href={`/${locale}/admin/seller-review?lot=${lot}`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      ) : null}
      {error ? (
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{labels.loadFailed}</span>
          <a className="underline" href={`/${locale}/admin/seller-review?lot=${lot}`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      ) : null}
      {applications?.length === 0 ? <ViewEmptyState title={labels.empty} /> : null}
      {applications && applications.length > 0 ? (
        <SellerReviewQueue
          applications={applications}
          locale={locale}
          lot={lot}
          messages={messages}
          reviewSeller={reviewSeller}
        />
      ) : null}
      {trust && (
        <section aria-labelledby="reputation-moderation" className="grid gap-3">
          <h2 className="font-display text-2xl" id="reputation-moderation">
            {messages.marketplaceTrust.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {labels.reputationLead}
          </p>
          <MarketplaceTrustForm
            {...trust}
            labels={messages.marketplaceTrust}
            locale={locale}
            lot={lot}
          />
        </section>
      )}
    </ShellLayout>
  );
}
