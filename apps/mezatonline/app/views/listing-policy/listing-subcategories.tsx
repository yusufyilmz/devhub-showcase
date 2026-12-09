"use client";

import {
  eligibleSubcategories,
  listingCategories,
} from "@shared/mezatonline-lib/services/listing-policy";

import type { Messages } from "@mezatonline/i18n";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/accordion";
import { ListingReviewBadge } from "../marketplace/listing-review-badge";

export function ListingSubcategories({ labels }: { labels: Messages["listingPolicy"] }) {
  return (
    <Accordion
      className="rounded-2xl border bg-card px-4"
      defaultValue={[...listingCategories]}
      type="multiple"
    >
      {listingCategories.map((category) => (
        <AccordionItem key={category} value={category}>
          <AccordionTrigger className="font-display text-xl hover:no-underline">
            <h3 id={`listing-${category}`}>{labels.categories[category]}</h3>
          </AccordionTrigger>
          <AccordionContent>
            <dl className="divide-y">
              {eligibleSubcategories
                .filter((item) => item.category === category)
                .map(({ id, review }) => (
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                    key={id}
                  >
                    <dt className="text-sm wrap-anywhere">{labels.subcategories[id]}</dt>
                    <dd>
                      <ListingReviewBadge labels={labels.review} review={review} />
                    </dd>
                  </div>
                ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
