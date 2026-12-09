import type {
  AuctionSubmission,
  AuctionSubmissionStatus,
} from "@shared/mezatonline-lib/repositories/auctions";
import { Gavel, Package } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Card, CardContent } from "../../components/card";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import { SubmissionForm } from "./submission-form";
import { SubmissionTermsSummary } from "./submission-terms-summary";

type Labels = Messages["auctionSubmissions"];
type Action = (form: FormData) => Promise<void>;
type Item = { id: string; title: string };

const statusTone: Partial<Record<AuctionSubmissionStatus, string>> = {
  approved: "bg-success text-success-foreground",
  changes_requested: "bg-warning text-warning-foreground",
  live: "bg-success text-success-foreground",
  pending_review: "bg-warning text-warning-foreground",
  scheduled: "bg-success text-success-foreground",
  sold: "bg-success text-success-foreground",
};

function StatusBadge({ labels, status }: { labels: Labels; status: AuctionSubmissionStatus }) {
  return (
    <Badge
      className={`whitespace-normal ${statusTone[status] ?? ""}`}
      variant={status === "rejected" ? "destructive" : "secondary"}
    >
      {labels.status[status]}
    </Badge>
  );
}

function progressSteps(labels: Labels, status: AuctionSubmissionStatus) {
  const decided = status !== "draft" && status !== "pending_review";
  return [
    { current: status === "draft", id: "draft", label: labels.status.draft },
    { current: status === "pending_review", id: "review", label: labels.status.pending_review },
    {
      current: decided,
      id: "outcome",
      label: decided ? labels.status[status] : labels.outcomePending,
    },
  ];
}

function SubmissionProgress({
  labels,
  status,
}: {
  labels: Labels;
  status: AuctionSubmissionStatus;
}) {
  return (
    <ol aria-label={labels.progress} className="grid gap-2 sm:grid-cols-3">
      {progressSteps(labels, status).map((step, index) => (
        <li
          aria-current={step.current ? "step" : undefined}
          className={`grid gap-1 rounded-xl border p-3 ${step.current ? "border-primary bg-secondary" : "bg-card"}`}
          key={step.id}
        >
          <span className="text-xs text-muted-foreground">{index + 1}</span>
          <span className="font-medium">{step.label}</span>
        </li>
      ))}
    </ol>
  );
}

function outcome(labels: Labels, status: AuctionSubmissionStatus) {
  if (status === "pending_review")
    return { text: labels.waitingReview, variant: "warning" as const };
  if (status === "changes_requested")
    return { text: labels.changesRequestedLead, variant: "warning" as const };
  if (status === "rejected") return { text: labels.rejectedLead, variant: "destructive" as const };
  if (status === "draft") return null;
  return { text: labels.acceptedLead, variant: "success" as const };
}

function SubmissionNotices({
  error,
  labels,
  notice,
  published,
}: {
  error: boolean;
  labels: Labels;
  notice?: string;
  published: boolean;
}) {
  return (
    <>
      {(error || notice === "failed") && (
        <Banner live="assertive" role="alert" variant="destructive">
          {error ? labels.loadFailed : labels.saveFailed}
        </Banner>
      )}
      {notice === "draft" && <Banner variant="success">{labels.draftSaved}</Banner>}
      {notice === "submit" && (
        <Banner variant="success">{published ? labels.published : labels.submitted}</Banner>
      )}
    </>
  );
}

function RequestList({
  labels,
  path,
  selectedId,
  submissions,
}: {
  labels: Labels;
  path: string;
  selectedId?: string;
  submissions: AuctionSubmission[];
}) {
  return (
    <Card>
      <CardContent className="grid gap-2 p-3">
        <nav aria-label={labels.title} className="grid gap-2">
          <HeaderLink
            aria-current={selectedId ? undefined : "page"}
            className="h-auto w-full min-w-0 justify-start whitespace-normal"
            href={path}
          >
            {labels.newRequest}
          </HeaderLink>
          {submissions.length === 0 ? (
            <p className="px-2 text-sm text-muted-foreground">{labels.emptyRequests}</p>
          ) : null}
          {submissions.map((submission) => (
            <HeaderLink
              aria-current={submission.id === selectedId ? "page" : undefined}
              className="h-auto w-full min-w-0 items-start justify-start whitespace-normal"
              href={`${path}?submission=${submission.id}`}
              key={submission.id}
            >
              <span className="grid min-w-0 gap-1 py-1">
                <span className="wrap-anywhere font-semibold">{submission.title}</span>
                <StatusBadge labels={labels} status={submission.status} />
              </span>
            </HeaderLink>
          ))}
        </nav>
      </CardContent>
    </Card>
  );
}

function SubmissionHistory({
  labels,
  submission,
}: {
  labels: Labels;
  submission: AuctionSubmission;
}) {
  if (!submission.history.length) return null;
  return (
    <section className="grid gap-3 rounded-xl border p-4">
      <h3 className="font-medium">{labels.history}</h3>
      <ol className="grid gap-2">
        {submission.history.map(({ id, reason, status }) => (
          <li className="grid gap-1 rounded-lg bg-muted/40 p-3" key={id}>
            <StatusBadge labels={labels} status={status} />
            {reason ? (
              <p className="wrap-anywhere whitespace-pre-line text-muted-foreground">{reason}</p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AuctionSubmissionsPage({
  error,
  itemId,
  items,
  locale,
  messages,
  notice,
  requestId,
  saveSubmission,
  selected,
  submissions,
}: {
  error: boolean;
  itemId?: string;
  items: Item[];
  locale: Locale;
  messages: Messages;
  notice?: string;
  requestId: string;
  saveSubmission: Action;
  selected?: AuctionSubmission;
  submissions: AuctionSubmission[];
}) {
  const labels = messages.auctionSubmissions;
  const path = `/${locale}/account/auctions`;
  const editable =
    !selected || selected.status === "draft" || selected.status === "changes_requested";
  const review = selected ? outcome(labels, selected.status) : null;
  return (
    <ShellLayout
      description={labels.lead}
      headerActions={
        <HeaderLink href={`/${locale}/account/items`} icon={Package}>
          {messages.sellerItems.title}
        </HeaderLink>
      }
      title={labels.title}
    >
      <SubmissionNotices
        error={error}
        labels={labels}
        notice={notice}
        published={Boolean(selected?.auction_slug)}
      />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(16rem,18rem)_minmax(0,40rem)]">
        <RequestList
          labels={labels}
          path={path}
          selectedId={selected?.id}
          submissions={submissions}
        />
        <div className="grid min-w-0 gap-4">
          {selected ? (
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-2xl wrap-anywhere">{selected.title}</h2>
                <StatusBadge labels={labels} status={selected.status} />
              </div>
              <SubmissionProgress labels={labels} status={selected.status} />
              {review ? <Banner variant={review.variant}>{review.text}</Banner> : null}
            </div>
          ) : null}
          {editable ? (
            <SubmissionForm
              itemId={itemId}
              items={items}
              labels={labels}
              locale={locale}
              requestId={requestId}
              saveSubmission={saveSubmission}
              selected={selected}
            />
          ) : null}
          {selected && !editable ? (
            <SubmissionTermsSummary labels={labels} locale={locale} submission={selected} />
          ) : null}
          {selected?.auction_slug ? (
            <HeaderLink
              className="justify-self-start"
              href={`/${locale}/auctions/${selected.auction_slug}`}
              icon={Gavel}
            >
              {messages.memberStore.openAuction}
            </HeaderLink>
          ) : null}
          {selected ? <SubmissionHistory labels={labels} submission={selected} /> : null}
        </div>
      </div>
    </ShellLayout>
  );
}
