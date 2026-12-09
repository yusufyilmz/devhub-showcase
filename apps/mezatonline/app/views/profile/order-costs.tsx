import type { WinnerOrder } from "@shared/mezatonline-lib/repositories/auctions";
import { formatMoney } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

export function OrderCosts({
  order,
  labels,
  locale,
  sale = false,
  variant = "compact",
}: {
  order: Pick<WinnerOrder, "amount_kurus" | "breakdown">;
  labels: Messages["orderCheckout"];
  locale: Locale;
  sale?: boolean;
  variant?: "compact" | "detail";
}) {
  const costs = order.breakdown;
  const lines = costs
    ? ([
        [labels.itemPrice, costs.price],
        [labels.sellerCommission, costs.commission],
        [labels.buyerShipping, costs.shipping],
        [labels.buyerTax, costs.tax],
      ] as const)
    : [];
  const total = costs ? (sale ? costs.sellerTotal : costs.buyerTotal) : order.amount_kurus;
  const totalLabel = sale ? labels.sellerTotal : labels.amount;

  if (variant === "detail") {
    return (
      <div className="grid min-w-0 gap-2">
        {!costs && <p className="text-sm text-muted-foreground">{labels.breakdownUnavailable}</p>}
        <table className="w-full border-separate border-spacing-y-1 text-sm">
          <caption className="mb-2 text-left font-medium">{labels.costSummary}</caption>
          <tbody>
            {lines.map(([label, amount]) => (
              <tr key={label}>
                <th className="pr-4 text-left font-normal text-muted-foreground" scope="row">
                  {label}
                </th>
                <td className="text-right tabular-nums">{formatMoney(amount, locale)}</td>
              </tr>
            ))}
            <tr className="font-semibold">
              <th className="pr-4 pt-2 text-left" scope="row">
                {totalLabel}
              </th>
              <td className="pt-2 text-right tabular-nums">{formatMoney(total, locale)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <dl className="grid gap-1 text-sm">
      {lines.map(([label, amount]) => (
        <div className="flex justify-between gap-4" key={label}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="tabular-nums">{formatMoney(amount, locale)}</dd>
        </div>
      ))}
      <div className="flex justify-between gap-4 font-semibold">
        <dt>{totalLabel}</dt>
        <dd className="tabular-nums">{formatMoney(total, locale)}</dd>
      </div>
    </dl>
  );
}
