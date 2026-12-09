import type { SellerReputation as Reputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { BadgeCheck, Star } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/tooltip";

export function SellerReputation({
  labels,
  locale,
  reputation,
  showReviews = false,
}: {
  labels: Messages["sellerReputation"];
  locale: Locale;
  reputation: Reputation;
  showReviews?: boolean;
}) {
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  return (
    <section
      aria-label={labels.title}
      className="grid gap-3 rounded-xl border bg-card p-4 text-card-foreground"
    >
      {reputation.verified && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge tabIndex={0}>
                  <DecorativeIcon icon={BadgeCheck} />
                  {labels.verified}
                </Badge>
              </TooltipTrigger>
              <TooltipContent className="max-w-64">{labels.earned}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <span className="text-muted-foreground sm:hidden">{labels.earned}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span>{labels.sales.replace("{count}", number.format(reputation.completed_sales))}</span>
        <span className="inline-flex items-center gap-1">
          <DecorativeIcon icon={Star} />
          {reputation.average_stars === null
            ? labels.unrated
            : labels.average.replace("{rating}", number.format(reputation.average_stars))}
        </span>
        <span>{labels.count.replace("{count}", number.format(reputation.review_count))}</span>
      </div>
      <p className="text-sm text-muted-foreground">{labels.notAuthenticity}</p>
      {showReviews && reputation.progress && (
        <p className="text-sm text-muted-foreground">
          {labels.progress
            .replace("{sales}", number.format(reputation.progress.min_sales))
            .replace("{reviews}", number.format(reputation.progress.min_reviews))
            .replace("{rating}", number.format(reputation.progress.min_average))}
        </p>
      )}
      {showReviews && reputation.reviews.length > 0 && (
        <div className="grid gap-2">
          <h2 className="font-semibold">{labels.recent}</h2>
          <ul className="divide-y">
            {reputation.reviews.map((review) => (
              <li className="grid gap-1 py-2 text-sm" key={review.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <span>{labels.average.replace("{rating}", number.format(review.stars))}</span>
                  <Badge variant="secondary">{labels.purchase}</Badge>
                  <time className="text-muted-foreground" dateTime={review.date}>
                    {new Intl.DateTimeFormat(locale, {
                      dateStyle: "medium",
                      timeZone: "UTC",
                    }).format(new Date(review.date))}
                  </time>
                </div>
                {review.body && <p className="wrap-anywhere whitespace-pre-line">{review.body}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
