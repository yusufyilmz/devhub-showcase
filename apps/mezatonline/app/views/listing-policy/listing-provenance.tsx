import type { Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";

export function ListingProvenance({ labels }: { labels: Messages["listingPolicy"] }) {
  return (
    <Banner className="mb-0" live="off" role="note" variant="warning">
      {labels.provenance}
    </Banner>
  );
}
