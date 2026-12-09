import type { AuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { ViewEmptyState } from "../../components/view-empty-state";
import { ShellLayout } from "../../layout/page/shell-layout";
import { AuctionSubmissionQueue } from "./auction-submission-queue";
import { ReviewNavigation } from "./review-navigation";

type ReviewSubmission = AuctionSubmission & {
  holdReason?: string;
  photoLoadFailed: boolean;
  photos: string[];
};

export function AuctionSubmissionReviewPage({
  action,
  canClearHold = false,
  canReviewBusiness,
  error,
  locale,
  lot,
  messages,
  notice,
  submissions,
}: {
  action: (form: FormData) => Promise<void>;
  canClearHold?: boolean;
  canReviewBusiness: boolean;
  error: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  notice?: string;
  submissions: ReviewSubmission[];
}) {
  const labels = messages.auctionSubmissions;
  const failed = error || notice === "failed";
  return (
    <ShellLayout description={labels.reviewLead} title={labels.reviewTitle}>
      <ReviewNavigation
        canReviewBusiness={canReviewBusiness}
        canReviewCatalog
        current="auction-submissions"
        locale={locale}
        lot={lot}
        messages={messages}
      />
      {failed && (
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{error ? labels.loadFailed : labels.decisionFailed}</span>
          <a className="underline" href={`/${locale}/admin/auction-submissions`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      )}
      {notice === "decision" && <Banner variant="success">{labels.decisionSaved}</Banner>}
      {!submissions.length && !error && <ViewEmptyState title={labels.queueEmpty} />}
      {submissions.length > 0 && (
        <AuctionSubmissionQueue
          action={action}
          canClearHold={canClearHold}
          locale={locale}
          messages={messages}
          submissions={submissions}
        />
      )}
    </ShellLayout>
  );
}
