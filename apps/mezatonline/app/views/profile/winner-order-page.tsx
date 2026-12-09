"use client";

import { useFormStatus } from "react-dom";

import type { DeliveryEvent, WinnerOrder } from "@shared/mezatonline-lib/repositories/auctions";
import type { WinnerReview } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Card, CardContent } from "../../components/card";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import { OrderCosts } from "./order-costs";
import { WinnerReviewForm } from "./winner-review-form";

export function WinnerOrderPage({
  action,
  delivery,
  loadError = false,
  locale,
  messages,
  order,
  payment,
  review,
  sale = false,
  slug,
}: {
  action: (form: FormData) => Promise<void>;
  delivery?: {
    action: (form: FormData) => Promise<void>;
    actions: string[];
    events: DeliveryEvent[];
    status?: string;
  };
  loadError?: boolean;
  locale: Locale;
  messages: Messages;
  order?: WinnerOrder;
  payment?: string;
  review?: { action: (form: FormData) => Promise<void>; data: WinnerReview; status?: string };
  sale?: boolean;
  slug: string;
}) {
  const labels = messages.orderCheckout;
  if (loadError || !order) {
    return (
      <ShellLayout title={labels.title}>
        <Banner live="assertive" role="alert" variant="destructive">
          <span>{labels.loadFailed}</span>
          <a className="underline" href={`/${locale}/account/orders/${slug}`}>
            {messages.common.tryAgain}
          </a>
        </Banner>
      </ShellLayout>
    );
  }
  const notice = statusNotice(order, labels);
  return (
    <ShellLayout
      headerActions={
        <HeaderLink href={`/${locale}/profile#purchases`}>
          {messages.accountDashboard.purchases}
        </HeaderLink>
      }
      title={labels.title}
    >
      <Card className="min-w-0 max-w-3xl">
        <CardContent className="grid gap-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h2 className="font-display text-2xl wrap-anywhere">{order.title}</h2>
            <Badge variant="secondary">{labels.status[order.status]}</Badge>
          </div>
          <Banner variant={notice.variant}>{notice.text}</Banner>
          <OrderCosts labels={labels} locale={locale} order={order} sale={sale} variant="detail" />
          {order.status === "awaiting_payment" && !sale && (
            <>
              {payment === "declined" && (
                <Banner role="alert" variant="destructive">
                  {labels.declined}
                </Banner>
              )}
              {payment === "failed" && (
                <Banner role="alert" variant="destructive">
                  {labels.failed}
                </Banner>
              )}
              <p className="text-muted-foreground">{labels.simulation}</p>
              <form action={action}>
                <PaymentButtons labels={labels} />
              </form>
            </>
          )}
          {delivery && (
            <DeliveryRecord
              currentStatus={order.status}
              delivery={delivery}
              labels={labels}
              locale={locale}
            />
          )}
        </CardContent>
      </Card>
      {review && (
        <WinnerReviewForm
          action={review.action}
          labels={messages.sellerReputation}
          review={review.data}
          status={review.status}
        />
      )}
    </ShellLayout>
  );
}

function statusNotice(
  order: WinnerOrder,
  labels: Messages["orderCheckout"],
): {
  text: string;
  variant: "default" | "destructive" | "success" | "warning";
} {
  if (order.status === "paid" && order.payment_source === "simulated") {
    return { text: labels.paid, variant: "success" as const };
  }
  if (order.status === "paid" && order.payment_source === "provider") {
    return { text: labels.providerPaid, variant: "default" as const };
  }
  const variant: "default" | "destructive" | "success" | "warning" =
    order.status === "disputed" ||
    order.status === "refunded" ||
    order.status === "awaiting_payment"
      ? "warning"
      : order.status === "cancelled"
        ? "destructive"
        : order.status === "delivered" || order.status === "completed"
          ? "success"
          : "default";
  return { text: labels.next[order.status], variant };
}

function DeliveryRecord({
  currentStatus,
  delivery,
  labels,
  locale,
}: {
  currentStatus: WinnerOrder["status"];
  delivery: {
    action: (form: FormData) => Promise<void>;
    actions: string[];
    events: DeliveryEvent[];
    status?: string;
  };
  labels: Messages["orderCheckout"];
  locale: Locale;
}) {
  return (
    <section aria-labelledby="delivery-record" className="grid gap-3">
      <h3 className="font-semibold" id="delivery-record">
        {labels.trace}
      </h3>
      {delivery.status === "failed" && (
        <Banner role="alert" variant="destructive">
          {labels.deliveryFailed}
        </Banner>
      )}
      {delivery.events.length > 0 && (
        <ol className="grid gap-2 text-sm">
          {delivery.events.map((event) => (
            <li key={event.event_id}>
              <span className="font-medium">
                {labels.status[event.previous_status]} → {labels.status[event.next_status]}
              </span>
              {event.note ? <span className="text-muted-foreground"> · {event.note}</span> : null}
              <time className="block text-muted-foreground" dateTime={event.created_at}>
                {formatTime(event.created_at, locale)}
              </time>
            </li>
          ))}
        </ol>
      )}
      {delivery.actions.length > 0 && (
        <form action={delivery.action} className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="delivery-note">{labels.deliveryNote}</Label>
            <Input id="delivery-note" maxLength={1000} name="note" />
          </div>
          <div className="flex flex-wrap gap-2">
            {delivery.actions.map((status) => (
              <Button key={status} name="status" type="submit" value={status} variant="outline">
                {orderActionLabel(status, currentStatus, labels)}
              </Button>
            ))}
          </div>
        </form>
      )}
    </section>
  );
}

function orderActionLabel(
  status: string,
  current: WinnerOrder["status"],
  labels: Messages["orderCheckout"],
) {
  if (status === current) return labels.delay;
  if (status === "disputed") return labels.dispute;
  if (status in labels.status) return labels.status[status as keyof typeof labels.status];
  return labels.updateDelivery;
}

function PaymentButtons({ labels }: { labels: Messages["orderCheckout"] }) {
  const { pending } = useFormStatus();
  return (
    <fieldset aria-busy={pending} className="flex flex-wrap gap-2" disabled={pending}>
      <Button name="operation" type="submit" value="pay">
        {pending ? labels.processing : labels.pay}
      </Button>
      <Button name="operation" type="submit" value="decline" variant="outline">
        {labels.simulateDecline}
      </Button>
    </fieldset>
  );
}
