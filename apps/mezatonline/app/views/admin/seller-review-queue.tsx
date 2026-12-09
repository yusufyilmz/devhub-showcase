"use client";

import { useState } from "react";

import type { PendingSellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";
import { Input } from "@shared/ui/input";
import { formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { type ModerationDecision, ModerationDecisionForm } from "./moderation-decision-form";
import { QueueChoice, QueueFilter } from "./queue-controls";

type SellerFilter = "all" | "business" | "individual";

export function SellerReviewQueue({
  applications,
  locale,
  lot,
  messages,
  reviewSeller,
}: {
  applications: PendingSellerApplication[];
  locale: Locale;
  lot: string;
  messages: Messages;
  reviewSeller: (formData: FormData) => Promise<void>;
}) {
  const labels = messages.sellerReview;
  const [filter, setFilter] = useState<SellerFilter>("all");
  const [selectedId, setSelectedId] = useState(applications[0]?.applicant_id ?? "");
  const visible = applications.filter(
    (application) => filter === "all" || application.seller_type === filter,
  );
  const selected =
    visible.find((application) => application.applicant_id === selectedId) ?? visible[0];

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-2 rounded-xl border bg-card px-4 py-3 text-sm leading-relaxed">
        <p>{labels.verificationLead}</p>
        <p>{labels.notReputation}</p>
        <p>{labels.notLegal}</p>
        <p className="text-muted-foreground">{labels.confidential}</p>
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-3">
          <QueueFilter
            legend={labels.filters}
            name="seller-queue-filter"
            onChange={(value) => setFilter(value as SellerFilter)}
            options={[
              { label: labels.filterAll, value: "all" },
              { label: labels.filterIndividual, value: "individual" },
              { label: labels.filterBusiness, value: "business" },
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
              aria-label={labels.selectApplication}
              className="grid max-h-80 gap-2 overflow-y-auto lg:max-h-[40rem]"
            >
              {visible.map((application) => (
                <QueueChoice
                  current={application.applicant_id === selected?.applicant_id}
                  key={application.applicant_id}
                  meta={messages.sellerApplication[application.seller_type]}
                  onSelect={() => setSelectedId(application.applicant_id)}
                  title={application.display_name}
                />
              ))}
            </section>
          )}
        </div>
        {selected && (
          <SellerApplicationDetail
            application={selected}
            key={selected.applicant_id}
            locale={locale}
            lot={lot}
            messages={messages}
            reviewSeller={reviewSeller}
          />
        )}
      </div>
    </div>
  );
}

function SellerApplicationDetail({
  application,
  locale,
  lot,
  messages,
  reviewSeller,
}: {
  application: PendingSellerApplication;
  locale: Locale;
  lot: string;
  messages: Messages;
  reviewSeller: (formData: FormData) => Promise<void>;
}) {
  const labels = messages.sellerReview;
  const headingId = `seller-review-${application.applicant_id}`;
  const decisions: ModerationDecision[] = [
    {
      ariaLabel: `${labels.verify} ${application.display_name}`,
      confirm: true,
      confirmBody: labels.confirmVerifyBody,
      confirmLabel: labels.confirmVerify,
      label: labels.verify,
      value: "verified",
    },
    {
      ariaLabel: `${labels.decline} ${application.display_name}`,
      confirm: true,
      confirmBody: labels.confirmDeclineBody,
      confirmLabel: labels.confirmDecline,
      label: labels.decline,
      value: "rejected",
      variant: "outline",
    },
  ];

  return (
    <section aria-labelledby={headingId} className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="font-display text-2xl leading-tight wrap-anywhere" id={headingId}>
          {application.display_name}
        </h2>
        <Badge variant="secondary">{messages.sellerApplication.status.pending}</Badge>
      </div>
      <h3 className="text-sm font-medium">{labels.evidence}</h3>
      <dl className="grid gap-3 text-sm sm:grid-cols-2 [&_dt]:text-muted-foreground [&_dd]:wrap-anywhere">
        <div>
          <dt>{messages.sellerApplication.sellerType}</dt>
          <dd>{messages.sellerApplication[application.seller_type]}</dd>
        </div>
        {application.business_name && (
          <div>
            <dt>{messages.sellerApplication.businessName}</dt>
            <dd>{application.business_name}</dd>
          </div>
        )}
        <div>
          <dt>{messages.sellerApplication.city}</dt>
          <dd>{application.city}</dd>
        </div>
        <div>
          <dt>{labels.submittedAt}</dt>
          <dd>
            <time dateTime={application.submitted_at}>
              {formatTime(application.submitted_at, locale)}
            </time>
          </dd>
        </div>
      </dl>
      <ModerationDecisionForm
        action={reviewSeller}
        ariaLabel={application.display_name}
        cancelLabel={messages.common.cancel}
        confirmBody={labels.confirmVerifyBody}
        decisions={decisions}
        fieldName="status"
        pendingLabel={messages.common.processing}
      >
        <Input name="locale" type="hidden" unstyled value={locale} />
        <Input name="lot" type="hidden" unstyled value={lot} />
        <Input name="applicantId" type="hidden" unstyled value={application.applicant_id} />
      </ModerationDecisionForm>
    </section>
  );
}
