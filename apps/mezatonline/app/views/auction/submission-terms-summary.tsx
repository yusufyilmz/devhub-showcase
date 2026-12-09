import type { ReactNode } from "react";

import type { AuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";
import { formatMoney } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

type Labels = Messages["auctionSubmissions"];

export function formatAuctionWallTime(value: string, locale: Locale) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value);
  if (!match) return value.replace("T", " ");
  const date = new Date(
    Date.UTC(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]),
      Number(match[4]),
      Number(match[5]),
    ),
  );
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}

function Term({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="tabular-nums wrap-anywhere">{children}</dd>
    </div>
  );
}

export function SubmissionTermsSummary({
  labels,
  locale,
  submission,
}: {
  labels: Labels;
  locale: Locale;
  submission: AuctionSubmission;
}) {
  return (
    <div className="grid gap-4">
      <section className="grid gap-3 rounded-xl border bg-secondary/25 p-4">
        <h3 className="font-medium">{labels.stageSchedule}</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          <Term label={labels.starts}>
            <time dateTime={submission.starts}>
              {formatAuctionWallTime(submission.starts, locale)}
            </time>
          </Term>
          <Term label={labels.ends}>
            <time dateTime={submission.ends}>{formatAuctionWallTime(submission.ends, locale)}</time>
          </Term>
        </dl>
        <p className="text-sm text-muted-foreground">{labels.timezoneNote}</p>
      </section>
      <section className="grid gap-3 rounded-xl border bg-secondary/25 p-4">
        <h3 className="font-medium">{labels.stagePricing}</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          <Term label={labels.opening}>{formatMoney(submission.opening, locale)}</Term>
          <Term label={labels.increment}>{formatMoney(submission.increment, locale)}</Term>
        </dl>
        <p className="text-sm text-muted-foreground">{labels.amountNote}</p>
      </section>
      <section className="grid gap-3 rounded-xl border bg-secondary/25 p-4">
        <h3 className="font-medium">{labels.stageReserve}</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          <Term label={labels.reserve}>
            {submission.reserve === null
              ? labels.noReserve
              : formatMoney(submission.reserve, locale)}
          </Term>
          <Term label={labels.buyNow}>
            {submission.buy_now === null
              ? labels.noBuyNow
              : formatMoney(submission.buy_now, locale)}
          </Term>
        </dl>
        <p className="text-sm text-muted-foreground">{labels.reserveRules}</p>
      </section>
      <section className="grid gap-2 rounded-xl border bg-secondary/25 p-4">
        <h3 className="font-medium">{labels.stageFees}</h3>
        <p className="text-sm text-muted-foreground">{labels.feesNote}</p>
      </section>
    </div>
  );
}
