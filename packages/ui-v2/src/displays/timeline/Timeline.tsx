import type { ReactNode } from "react";

import { cn } from "cn";

export type TimelineProps = {
  /** TimelineItem children, in chronological order. */
  children: ReactNode;
  className?: string;
};

/** An ordered list of events. The connector between items is drawn by each TimelineItem. */
export function Timeline({ children, className }: TimelineProps) {
  return <ol className={cn("m-0 flex list-none flex-col p-0", className)}>{children}</ol>;
}
