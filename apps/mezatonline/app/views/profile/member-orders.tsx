import Link from "next/link";

import type { MemberOrder } from "@shared/mezatonline-lib/repositories/auctions";
import { formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { OrderCosts } from "./order-costs";

export function MemberOrders({
  costLabels,
  labels,
  locale,
  orders,
}: {
  costLabels: Messages["orderCheckout"];
  labels: Messages["accountDashboard"];
  locale: Locale;
  orders: MemberOrder[] | null;
}) {
  const groups = [
    { empty: labels.noPurchases, id: "purchases", kind: "purchase", title: labels.purchases },
    { empty: labels.noSales, id: "sales", kind: "sale", title: labels.sales },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {groups.map(({ id, kind, title, empty }) => {
        const entries = orders?.filter((order) => order.kind === kind);
        return (
          <Card asChild className="min-w-0 scroll-mt-4" key={id}>
            <section aria-labelledby={`${id}-title`} id={id}>
              <CardHeader>
                <CardTitle>
                  <h2 id={`${id}-title`}>{title}</h2>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {entries ? (
                  <OrderList
                    costLabels={costLabels}
                    empty={empty}
                    entries={entries}
                    locale={locale}
                  />
                ) : (
                  <Banner role="alert" variant="destructive">
                    {labels.historyError}
                  </Banner>
                )}
              </CardContent>
            </section>
          </Card>
        );
      })}
    </div>
  );
}

function OrderList({
  costLabels,
  empty,
  entries,
  locale,
}: {
  costLabels: Messages["orderCheckout"];
  empty: string;
  entries: MemberOrder[];
  locale: Locale;
}) {
  if (!entries.length) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="divide-y">
      {entries.map((entry) => (
        <li className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2" key={entry.slug}>
          <div className="grid min-w-0 gap-1">
            <Link
              className="rounded-sm text-primary underline underline-offset-4 wrap-anywhere"
              href={`/${locale}/account/orders/${entry.slug}`}
            >
              {entry.title}
            </Link>
            <time className="text-sm text-muted-foreground" dateTime={entry.created_at}>
              {formatTime(entry.created_at, locale)}
            </time>
          </div>
          <OrderCosts
            labels={costLabels}
            locale={locale}
            order={entry}
            sale={entry.kind === "sale"}
          />
        </li>
      ))}
    </ul>
  );
}
