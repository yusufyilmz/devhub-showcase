"use client";

import type { ReactNode } from "react";

import { getMessages } from "@internal/config/i18n";
import type { PageForgeSectionNode } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";

import { useVisibleEntries } from "./useVisibleEntries";

type Entry = { id: string; content: ReactNode; visibility?: PageForgeSectionNode["visibility"] };

// Only the owning application supplies a checkout. Authored content never supplies
// a price, payment field or destination for an actual payment request.
type Checkout = {
  summary: ReactNode;
  fields: ReactNode;
  pending: boolean;
  onRequestPayment: () => void;
};

export function BasketCollection({
  entries,
  label,
  language,
  checkout,
}: {
  entries: readonly Entry[];
  label: string;
  language?: string;
  checkout?: Checkout;
}) {
  const items = useVisibleEntries(entries);
  const t = getMessages(language?.split("-")[0] === "tr" ? "tr" : "en").studio.sectionBasket;
  if (!checkout && !items.length) return null;
  return (
    <fieldset aria-label={label} className="@container min-w-0">
      <div className="grid items-start gap-lg @min-[42rem]:grid-cols-2">
        <div className="grid min-w-0 gap-md">
          <h3 className="text-lg font-semibold">{t.summary}</h3>
          {checkout
            ? checkout.summary
            : items.map(({ content, id }) => (
                <div className="min-w-0" key={id}>
                  {content}
                </div>
              ))}
        </div>
        <div className="grid min-w-0 gap-md rounded-xl border border-border bg-card p-lg text-card-foreground">
          <h3 className="text-lg font-semibold">{t.payment}</h3>
          {checkout ? checkout.fields : <p className="text-sm text-muted-foreground">{t.note}</p>}
          <Button
            aria-busy={checkout?.pending}
            className="h-auto min-h-10 whitespace-normal"
            disabled={!checkout || checkout.pending}
            onClick={checkout && !checkout.pending ? () => checkout.onRequestPayment() : undefined}
            type="button"
          >
            {checkout?.pending ? t.pending : t.pay}
          </Button>
        </div>
      </div>
    </fieldset>
  );
}
