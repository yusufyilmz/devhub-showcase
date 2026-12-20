"use client";

import type { ReactNode } from "react";

import { Button } from "../../actions/button";
import { useVisibleEntries } from "./useVisibleEntries";
import type { Visibility } from "./visibility";

type Entry = { id: string; content: ReactNode; visibility?: Visibility };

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
  labels: t,
  checkout,
}: {
  entries: readonly Entry[];
  label: string;
  labels: Record<"summary" | "payment" | "note" | "pay" | "pending", string>;
  checkout?: Checkout;
}) {
  const items = useVisibleEntries(entries);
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
