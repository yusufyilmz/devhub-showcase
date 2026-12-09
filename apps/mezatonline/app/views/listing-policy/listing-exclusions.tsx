import { listingSubcategories } from "@shared/mezatonline-lib/services/listing-policy";

import type { Messages } from "@mezatonline/i18n";

import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { ListingReviewBadge } from "../marketplace/listing-review-badge";

export function ListingExclusions({ labels }: { labels: Messages["listingPolicy"] }) {
  return (
    <section aria-labelledby="listing-exclusions">
      <Card className="bg-linear-to-br from-secondary/45 via-card to-card">
        <CardHeader className="border-b border-border/80">
          <CardTitle>
            <h2 className="font-display text-2xl" id="listing-exclusions">
              {labels.exclusionsHeading}
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <dl className="divide-y">
            {listingSubcategories
              .filter(({ review }) => review === "excluded")
              .map(({ id, review }) => (
                <div
                  className="flex flex-wrap items-center gap-2 py-2 first:pt-0 last:pb-0"
                  key={id}
                >
                  <dt>{labels.subcategories[id]}</dt>
                  <dd>
                    <ListingReviewBadge labels={labels.review} review={review} />
                  </dd>
                </div>
              ))}
          </dl>
          <ul className="grid list-disc gap-2 ps-5 text-muted-foreground text-sm">
            {Object.values(labels.exclusions).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
