"use client";

import { type ReactNode, useId } from "react";

import { Minus, Plus } from "lucide-react";

import { StudioButton } from "../../../actions/studio-button";
import { isSectionImage } from "../../../display/media/section-image";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import {
  OrderSummary,
  type OrderSummaryItem,
  type OrderSummaryProps,
} from "../order-summary/OrderSummary";

export type BagCheckoutItem = OrderSummaryItem & {
  quantity: number;
  maxQuantity?: number;
  decrementLabel: string;
  incrementLabel: string;
};

type InlineBagProps = {
  layout: "inline-bag";
  title: string;
  items: readonly BagCheckoutItem[];
  total?: OrderSummaryProps["total"];
  showQuantity?: boolean;
  emptyMessage?: string;
  checkoutLabel: string;
  onCheckout?: () => void;
  onQuantityChange?: (itemId: string, quantity: number) => void;
};

type BasketPaymentProps = {
  layout: "basket-payment";
  title: string;
  description?: string;
  summary: OrderSummaryProps;
  paymentTitle: string;
  paymentFields?: ReactNode;
  paymentNote?: string;
  payLabel: string;
  paymentPending?: boolean;
  onRequestPayment?: () => void;
};

export type BagCheckoutSectionProps = InlineBagProps | BasketPaymentProps;

function InlineBag({
  title,
  items,
  total,
  emptyMessage,
  checkoutLabel,
  onCheckout,
  onQuantityChange,
  showQuantity = true,
}: InlineBagProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[31.5rem] gap-md rounded-xl border border-border bg-card p-md text-card-foreground sm:p-lg"
    >
      <SectionHeading id={titleId} level={2} title={title} />
      {items.length > 0 ? (
        <ul className="m-0 grid list-none gap-md p-0">
          {items.map((item) => (
            <li className="flex flex-wrap items-start gap-sm" key={item.id}>
              {item.image && isSectionImage(item.image.src) && (
                // biome-ignore lint/performance/noImgElement: Consumer media loads in the browser without a server proxy.
                <img
                  alt={item.image.alt}
                  className="size-14 rounded-lg object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={item.image.src}
                />
              )}
              <div className="grid min-w-24 flex-1 gap-xs">
                <div>
                  <p className="font-medium">{item.title}</p>
                  {item.description && (
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  )}
                </div>
                {showQuantity && (
                  <div className="flex items-center gap-xs">
                    <StudioButton
                      aria-label={item.decrementLabel}
                      disabled={!onQuantityChange || item.quantity <= 1}
                      onClick={() => onQuantityChange?.(item.id, item.quantity - 1)}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Minus aria-hidden="true" size={14} />
                    </StudioButton>
                    <span aria-live="polite" className="tabular-nums">
                      {item.quantity}
                    </span>
                    <StudioButton
                      aria-label={item.incrementLabel}
                      disabled={
                        !onQuantityChange ||
                        item.quantity >= (item.maxQuantity ?? Number.POSITIVE_INFINITY)
                      }
                      onClick={() => onQuantityChange?.(item.id, item.quantity + 1)}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Plus aria-hidden="true" size={14} />
                    </StudioButton>
                  </div>
                )}
              </div>
              <p className="text-sm tabular-nums">{item.price}</p>
            </li>
          ))}
        </ul>
      ) : (
        emptyMessage && <p className="text-muted-foreground">{emptyMessage}</p>
      )}
      {total && (
        <dl className="border-t border-border pt-sm">
          <div className="flex flex-wrap justify-between gap-xs font-semibold">
            <dt>{total.label}</dt>
            <dd className="tabular-nums">{total.amount}</dd>
          </div>
        </dl>
      )}
      <StudioButton disabled={!onCheckout || !items.length} onClick={onCheckout} type="button">
        {checkoutLabel}
      </StudioButton>
    </section>
  );
}

function BasketPayment({
  title,
  description,
  summary,
  paymentTitle,
  paymentFields,
  paymentNote,
  payLabel,
  paymentPending,
  onRequestPayment,
}: BasketPaymentProps) {
  const titleId = useId();
  const paymentId = useId();

  return (
    <section aria-labelledby={titleId} className="mx-auto grid max-w-[70rem] gap-lg px-5 py-xl">
      <SectionHeading description={description} id={titleId} level={2} title={title} />
      <div className="grid items-start gap-md lg:grid-cols-2 lg:gap-xl">
        <OrderSummary {...summary} />
        <section
          aria-labelledby={paymentId}
          className="grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground sm:p-lg"
        >
          <h3 className="text-xl font-semibold tracking-tight" id={paymentId}>
            {paymentTitle}
          </h3>
          {paymentFields}
          <Separator />
          <StudioButton
            disabled={!onRequestPayment || !summary.items.length}
            loading={paymentPending}
            onClick={onRequestPayment}
            type="button"
          >
            {payLabel}
          </StudioButton>
          {paymentNote && <p className="text-sm text-muted-foreground">{paymentNote}</p>}
        </section>
      </div>
    </section>
  );
}

export function BagCheckoutSection(props: BagCheckoutSectionProps) {
  return props.layout === "inline-bag" ? <InlineBag {...props} /> : <BasketPayment {...props} />;
}
