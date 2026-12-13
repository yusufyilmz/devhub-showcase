"use client";

import { useId, useState } from "react";

import { StudioButton } from "../../../actions/studio-button";
import { isSectionImage } from "../../../display/media/section-image";
import { Input } from "../../../forms/input";
import { Label } from "../../../forms/label";
import { Separator } from "../../../layout/separator";

export type OrderSummaryItem = {
  id: string;
  title: string;
  description?: string;
  price: string;
  image?: { src: string; alt: string };
};

export type OrderSummaryAmount = { id: string; label: string; amount: string };

export type OrderSummaryProps = {
  title: string;
  items: readonly OrderSummaryItem[];
  amounts: readonly OrderSummaryAmount[];
  total: { label: string; amount: string };
  emptyMessage?: string;
  discount?: {
    label: string;
    applyLabel: string;
    placeholder?: string;
    onApply?: (code: string) => void;
    pending?: boolean;
  };
};

export function OrderSummary({
  title,
  items,
  amounts,
  total,
  emptyMessage,
  discount,
}: OrderSummaryProps) {
  const headingId = useId();
  const inputId = useId();
  const [code, setCode] = useState("");

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-md text-card-foreground sm:p-lg"
    >
      <h3 className="text-xl font-semibold tracking-tight" id={headingId}>
        {title}
      </h3>
      {items.length > 0 ? (
        <ul className="m-0 grid list-none gap-sm p-0">
          {items.map(({ id, title, description, price, image }) => (
            <li
              className="flex min-w-0 flex-wrap items-center gap-sm rounded-xl border border-border p-2.5"
              key={id}
            >
              {image && isSectionImage(image.src) && (
                // biome-ignore lint/performance/noImgElement: Consumer media loads in the browser without a server proxy.
                <img
                  alt={image.alt}
                  className="size-14 rounded-lg object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={image.src}
                />
              )}
              <div className="grid min-w-24 flex-1 gap-0.5">
                <p className="font-medium wrap-anywhere">{title}</p>
                {description && <p className="text-sm text-muted-foreground">{description}</p>}
              </div>
              <span className="text-sm tabular-nums">{price}</span>
            </li>
          ))}
        </ul>
      ) : (
        emptyMessage && <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      )}
      {discount && (
        <form
          className="grid gap-1.5"
          onSubmit={(event) => {
            event.preventDefault();
            if (code.trim() && !discount.pending) discount.onApply?.(code.trim());
          }}
        >
          <Label
            className={discount.placeholder ? "sr-only" : "text-sm font-medium"}
            htmlFor={inputId}
            unstyled
          >
            {discount.label}
          </Label>
          <div className="flex flex-wrap items-end gap-xs">
            <Input
              className="min-w-24 flex-1"
              id={inputId}
              onChange={(event) => setCode(event.target.value)}
              placeholder={discount.placeholder}
              value={code}
            />
            <StudioButton
              disabled={!discount.onApply || !code.trim()}
              loading={discount.pending}
              type="submit"
              variant="primary"
            >
              {discount.applyLabel}
            </StudioButton>
          </div>
        </form>
      )}
      <Separator />
      <dl className="grid gap-xs">
        {amounts.map(({ id, label, amount }) => (
          <div className="flex flex-wrap justify-between gap-xs text-sm" key={id}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-end tabular-nums">{amount}</dd>
          </div>
        ))}
        <div className="flex flex-wrap justify-between gap-xs pt-xs font-semibold">
          <dt>{total.label}</dt>
          <dd className="text-end tabular-nums">{total.amount}</dd>
        </div>
      </dl>
    </section>
  );
}
