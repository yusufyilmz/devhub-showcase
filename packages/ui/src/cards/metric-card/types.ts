export type MetricCardProps = {
  /** Non-negative observations, one per uniquely labeled period. */
  bars?: { label: string; series: readonly { label: string; value: number }[] };
  change?: string;
  className?: string;
  label: string;
  trend?: "up" | "down" | "flat";
  trendLabel?: string;
  value: number | string;
  view?: "regular" | "compact";
};
