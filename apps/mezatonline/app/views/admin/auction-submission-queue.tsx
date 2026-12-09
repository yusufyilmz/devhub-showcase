"use client";

import Image from "next/image";
import { useState } from "react";

import type { AuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Input } from "@shared/ui/input";
import { formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Label } from "../../components/label";
import { Textarea } from "../../components/textarea";
import { SubmissionTermsSummary } from "../auction/submission-terms-summary";
import { ListingReviewBadge } from "../marketplace/listing-review-badge";
import { type ModerationDecision, ModerationDecisionForm } from "./moderation-decision-form";
import { QueueChoice, QueueFilter } from "./queue-controls";

type ReviewSubmission = AuctionSubmission & {
  holdReason?: string;
  photoLoadFailed: boolean;
  photos: string[];
};

type QueueFilterValue = "all" | "hold" | "restricted" | "standard";

function isPolicyReview(submission: ReviewSubmission) {
  return (
    Boolean(submission.holdReason) ||
    getListingSubcategory(submission.category)?.review !== "standard"
  );
}

export function AuctionSubmissionQueue({
  action,
  canClearHold,
  locale,
  messages,
  submissions,
}: {
  action: (form: FormData) => Promise<void>;
  canClearHold: boolean;
  locale: Locale;
  messages: Messages;
  submissions: ReviewSubmission[];
}) {
  const labels = messages.auctionSubmissions;
  const [filter, setFilter] = useState<QueueFilterValue>("all");
  const [selectedId, setSelectedId] = useState(submissions[0]?.id ?? "");
  const visible = submissions.filter((submission) => {
    if (filter === "hold") return Boolean(submission.holdReason);
    if (filter === "restricted") return isPolicyReview(submission);
    if (filter === "standard") return !isPolicyReview(submission);
    return true;
  });
  const selected = visible.find((submission) => submission.id === selectedId) ?? visible[0];
  const groups = [
    {
      entries: visible.filter((submission) => !isPolicyReview(submission)),
      title: labels.standardSubmissions,
    },
    {
      entries: visible.filter(isPolicyReview),
      title: labels.policySubmissions,
    },
  ].filter(({ entries }) => entries.length);

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-3">
        <QueueFilter
          legend={labels.filters}
          name="auction-queue-filter"
          onChange={(value) => setFilter(value as QueueFilterValue)}
          options={[
            { label: labels.filterAll, value: "all" },
            { label: labels.filterStandard, value: "standard" },
            { label: labels.filterRestricted, value: "restricted" },
            { label: labels.filterHold, value: "hold" },
          ]}
          value={filter}
        />
        <p className="text-sm text-muted-foreground">
          {labels.queueCount.replace("{count}", String(visible.length))}
        </p>
        {visible.length === 0 ? (
          <p className="text-sm text-muted-foreground">{labels.noFilterMatch}</p>
        ) : (
          <section
            aria-label={labels.selectSubmission}
            className="grid max-h-80 gap-4 overflow-y-auto lg:max-h-[40rem]"
          >
            {groups.map(({ entries, title }) => (
              <section className="grid gap-2" key={title}>
                <h2 className="text-sm font-medium">{title}</h2>
                {entries.map((submission) => (
                  <QueueChoice
                    current={submission.id === selected?.id}
                    key={submission.id}
                    meta={labels.status[submission.status]}
                    onSelect={() => setSelectedId(submission.id)}
                    title={submission.title}
                  />
                ))}
              </section>
            ))}
          </section>
        )}
      </div>
      {selected && (
        <AuctionSubmissionDetail
          action={action}
          canClearHold={canClearHold}
          key={selected.id}
          locale={locale}
          messages={messages}
          submission={selected}
        />
      )}
    </div>
  );
}

function AuctionSubmissionDetail({
  action,
  canClearHold,
  locale,
  messages,
  submission,
}: {
  action: (form: FormData) => Promise<void>;
  canClearHold: boolean;
  locale: Locale;
  messages: Messages;
  submission: ReviewSubmission;
}) {
  const labels = messages.auctionSubmissions;
  const category = getListingSubcategory(submission.category);
  const blocked = submission.photoLoadFailed || Boolean(submission.holdReason);
  const decisions: ModerationDecision[] = [
    { confirm: false, disabled: blocked, label: labels.approve, value: "approved" },
    {
      confirm: false,
      label: labels.requestChanges,
      value: "changes_requested",
      variant: "outline",
    },
    {
      confirm: true,
      confirmLabel: labels.confirmDecision,
      label: labels.reject,
      value: "rejected",
      variant: "destructive",
    },
  ];
  if (submission.holdReason) {
    if (canClearHold) {
      decisions.push({
        confirm: true,
        confirmLabel: labels.confirmDecision,
        label: labels.clearHold,
        value: "clear-hold",
        variant: "outline",
      });
    }
  } else {
    decisions.push({
      confirm: true,
      confirmLabel: labels.confirmDecision,
      label: labels.hold,
      value: "hold",
      variant: "outline",
    });
  }

  return (
    <section aria-labelledby={`auction-${submission.id}`} className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2
          className="font-display text-2xl leading-tight wrap-anywhere"
          id={`auction-${submission.id}`}
        >
          {submission.title}
        </h2>
        <Badge variant="secondary">{labels.status[submission.status]}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        {category ? messages.listingPolicy.subcategories[category.id] : submission.category}
      </p>
      {category && (
        <ListingReviewBadge labels={messages.listingPolicy.review} review={category.review} />
      )}
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">{labels.starts}</dt>
          <dd>
            <time dateTime={submission.starts}>{formatTime(submission.starts, locale)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{labels.ends}</dt>
          <dd>
            <time dateTime={submission.ends}>{formatTime(submission.ends, locale)}</time>
          </dd>
        </div>
      </dl>
      {submission.holdReason && (
        <Banner variant="destructive">
          <strong>{labels.holdReason}</strong>
          <p className="wrap-anywhere whitespace-pre-line">{submission.holdReason}</p>
        </Banner>
      )}
      {submission.description && (
        <p className="wrap-anywhere whitespace-pre-line">{submission.description}</p>
      )}
      <div className="grid min-w-0 gap-2">
        <h3 className="text-sm font-medium">{labels.evidence}</h3>
        {submission.photoLoadFailed && (
          <Banner live="assertive" role="alert" variant="destructive">
            {messages.sellerItems.photoLoadFailed}
          </Banner>
        )}
        {submission.photos.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {submission.photos.map((url, index) => (
              <Image
                alt={`${submission.title} (${index + 1})`}
                className="aspect-square w-full rounded-lg object-cover"
                height={180}
                key={url}
                src={url}
                unoptimized
                width={180}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{labels.noPhotos}</p>
        )}
      </div>
      <SubmissionTermsSummary labels={labels} locale={locale} submission={submission} />
      {submission.history.length > 0 && (
        <div className="grid gap-2 rounded-xl border px-4 py-3">
          <h3 className="font-medium">{labels.history}</h3>
          <ol className="grid gap-2">
            {submission.history.map((entry) => (
              <li className="grid gap-1" key={entry.id}>
                <Badge variant="outline">{labels.status[entry.status]}</Badge>
                {entry.reason && (
                  <p className="text-sm wrap-anywhere whitespace-pre-wrap">{entry.reason}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      <ModerationDecisionForm
        action={action}
        ariaLabel={submission.title}
        cancelLabel={messages.common.cancel}
        confirmBody={labels.confirmBody}
        decisions={decisions}
        fieldName="decision"
        pendingLabel={messages.common.processing}
      >
        <Input name="locale" type="hidden" unstyled value={locale} />
        <Input name="id" type="hidden" unstyled value={submission.id} />
        <Input name="revision" type="hidden" unstyled value={submission.revision} />
        <Label htmlFor={`auction-note-${submission.id}`}>{labels.reason}</Label>
        <Textarea id={`auction-note-${submission.id}`} maxLength={1000} name="reason" required />
      </ModerationDecisionForm>
    </section>
  );
}
