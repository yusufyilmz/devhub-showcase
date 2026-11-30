import type { ReactNode } from "react";

export type FocusItem = {
  alt?: string;
  src: string;
  title: string;
};

export type ExpandableItem = {
  content: ReactNode;
  description?: string;
  id: number | string;
  thumbnail?: string;
  title: string;
};

export type MetricItem = {
  change: string;
  detail: string;
  direction?: "down" | "up";
  label: string;
  trend: string;
  value: string;
};

export type CardGroupProps = {
  className?: string;
  withExpandable?: readonly ExpandableItem[];
  withFocus?: readonly FocusItem[];
  withMetrics?: readonly MetricItem[];
};
