import type { Locale, Messages } from "@mezatonline/i18n";

import { HeaderLink } from "../../layout/header/header-link";

type Queue = "auction-submissions" | "item-review" | "seller-review";

export function ReviewNavigation({
  canReviewBusiness,
  canReviewCatalog,
  current,
  locale,
  lot,
  messages,
}: {
  canReviewBusiness: boolean;
  canReviewCatalog: boolean;
  current: Queue;
  locale: Locale;
  lot: string;
  messages: Messages;
}) {
  const links: { allowed: boolean; label: string; page: Queue }[] = [
    {
      allowed: canReviewCatalog,
      label: messages.auctionSubmissions.reviewTitle,
      page: "auction-submissions",
    },
    {
      allowed: canReviewCatalog,
      label: messages.auctionSubmissions.itemPolicyQueue,
      page: "item-review",
    },
    {
      allowed: canReviewBusiness,
      label: messages.auctionSubmissions.businessQueue,
      page: "seller-review",
    },
  ];
  return (
    <nav
      aria-label={messages.auctionSubmissions.moderation}
      className="mb-4 flex flex-wrap gap-2 rounded-xl border bg-card p-2"
    >
      {links
        .filter(({ allowed }) => allowed)
        .map(({ label, page }) => (
          <HeaderLink
            aria-current={current === page ? "page" : undefined}
            href={{
              pathname: `/${locale}/admin/${page}`,
              query: page === "auction-submissions" ? undefined : { lot },
            }}
            key={page}
          >
            {label}
          </HeaderLink>
        ))}
    </nav>
  );
}
