import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

export type TimelineProps = ComponentProps<"ol"> & {
  /** TimelineItem children, in chronological order. */
  children: ReactNode;
  className?: string;
};

/** An ordered list of events. The connector between items is drawn by each TimelineItem. */
export function Timeline({ children, className, ...props }: TimelineProps) {
  return (
    <ol {...props} className={cn("m-0 flex list-none flex-col p-0", className)}>
      {children}
    </ol>
  );
}
