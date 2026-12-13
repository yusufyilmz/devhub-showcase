import { cn } from "cn";

import { Badge } from "../../core/badge";
import { Card } from "../card";
import type { MetricCardProps } from "./types";

const trendVariants = { down: "destructive", flat: "secondary", up: "default" } as const;

export function MetricCard({
  bars,
  change,
  className,
  label,
  trend = "flat",
  trendLabel,
  value,
  view = "regular",
}: MetricCardProps) {
  return (
    <Card
      asChild
      className={cn(
        "flex min-h-[8.75rem] w-full items-center gap-[1.125rem] rounded-md border-border p-5 inset-shadow-none",
        className,
      )}
      interaction="static"
      layout="plain"
    >
      <article data-trend={trend} data-view={view}>
        <dl className="grid min-w-0 flex-1 justify-items-start gap-s wrap-anywhere">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-[2rem] font-semibold leading-tight tabular-nums">{value}</dd>
          {change ? (
            <dd>
              <Badge
                aria-label={trendLabel}
                className={trend === "flat" ? "bg-muted text-muted-foreground" : undefined}
                variant={trendVariants[trend]}
              >
                {change}
              </Badge>
            </dd>
          ) : null}
        </dl>
        {view === "regular" && bars ? <MetricBars {...bars} /> : null}
      </article>
    </Card>
  );
}

function MetricBars({ label, series }: NonNullable<MetricCardProps["bars"]>) {
  const entries = series.filter(({ value }) => Number.isFinite(value) && value >= 0);
  if (!entries.length) return null;
  const maximum = entries.reduce((highest, { value }) => Math.max(highest, value), 0);
  const values = entries.map((entry) => `${entry.label} ${entry.value}`).join(", ");
  return (
    <div
      aria-label={`${label}: ${values}`}
      className="flex h-11 w-[min(34%,6.875rem)] items-end gap-[clamp(2px,1vw,5px)]"
      role="img"
    >
      {entries.map(({ label: period, value }, index) => (
        <span
          className="w-full min-w-0 max-w-3 rounded-sm bg-primary"
          key={period}
          style={{
            height: `${maximum ? (value / maximum) * 100 : 0}%`,
            opacity: 0.38 + (0.5 * (index + 1)) / entries.length,
          }}
        />
      ))}
    </div>
  );
}
