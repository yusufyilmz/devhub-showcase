import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { cn } from "../../styles/cn";

export type MetricTrend = "up" | "down" | "flat";
export type MetricView = "regular" | "compact";

export type MetricCardProps = Omit<ComponentProps<"article">, "title"> & {
  label: ReactNode;
  value: ReactNode;
  /** Optional change text, for example "+12.4%". */
  change?: ReactNode;
  trend?: MetricTrend;
  /** Regular shows the chart; compact omits it. Matches the Figma `view` property. */
  view?: MetricView;
  /** Optional period values for the mini chart, drawn only in the regular view. */
  series?: ReadonlyArray<{ label: string; value: number }>;
  /** Optional geometry-only chart reveal on mount. */
  revealChart?: boolean;
};

const trendClass: Record<MetricTrend, string> = {
  down: "bg-destructive text-destructive-foreground",
  flat: "bg-muted text-muted-foreground",
  up: "bg-primary text-primary-foreground",
};

/** Show one metric with its trend and an optional mini chart. */
export function MetricCard({
  change,
  className,
  label,
  revealChart = false,
  series,
  trend = "flat",
  value,
  view = "regular",
  ...props
}: MetricCardProps) {
  const entries = (series ?? []).filter(({ value: point }) => Number.isFinite(point) && point >= 0);
  const maximum = entries.reduce((highest, { value: point }) => Math.max(highest, point), 0);
  const showChart = view === "regular" && entries.length > 0;

  return (
    <article
      className={cn(
        "flex w-full min-w-0 max-w-85 items-center gap-4.5 rounded-md border border-border bg-card p-5 text-card-foreground shadow-md",
        view === "compact" && "max-w-62.5",
        className,
      )}
      data-slot="metric-card"
      data-trend={trend}
      data-view={view}
      {...props}
    >
      <dl className="grid min-w-0 flex-1 justify-items-start gap-s">
        <dt className="text-sm leading-5.25 text-muted-foreground">{label}</dt>
        <dd className="text-3xl font-semibold leading-tight tabular-nums">{value}</dd>
        {change ? (
          <dd
            className={cn(
              "rounded-full px-s py-0.5 text-xs leading-4.5 font-medium",
              trendClass[trend],
            )}
          >
            {change}
          </dd>
        ) : null}
      </dl>
      {showChart ? (
        <div
          aria-label={`${typeof label === "string" ? label : "Trend"}: ${entries
            .map((entry) => `${entry.label} ${entry.value}`)
            .join(", ")}`}
          className={cn(
            "flex h-14.5 w-27.5 items-end justify-center pt-3.5 gap-1.25",
            revealChart && "motion-chart-reveal",
          )}
          role="img"
        >
          {entries.map((entry, index) => (
            <span
              className="w-3 rounded-sm bg-primary"
              key={entry.label}
              style={
                {
                  "--motion-index": revealChart ? Math.min(index, 5) : undefined,
                  height: `${maximum ? (entry.value / maximum) * 100 : 0}%`,
                  opacity: 0.38 + (0.5 * (index + 1)) / entries.length,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : null}
    </article>
  );
}
