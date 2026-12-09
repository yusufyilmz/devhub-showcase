import type { Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";

export function ListingReviewBadge({
  labels,
  review,
}: {
  labels: Messages["listingPolicy"]["review"];
  review: keyof Messages["listingPolicy"]["review"];
}) {
  return (
    <Badge
      className={
        review === "documentation"
          ? "bg-warning whitespace-normal text-warning-foreground"
          : "whitespace-normal"
      }
      variant={review === "excluded" ? "destructive" : "secondary"}
    >
      {labels[review]}
    </Badge>
  );
}
