import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

export type KeyValueProps = {
  /** Short name for the value, such as "Published". */
  label: ReactNode;
  /** The value itself. */
  value: ReactNode;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
};

/** A term and value for metadata. Render it inside a description list. */
export function KeyValue({
  className,
  label,
  labelClassName,
  value,
  valueClassName,
}: KeyValueProps) {
  return (
    <div className={cn("grid min-w-0 gap-xs wrap-anywhere", className)}>
      <dt className={cn("text-sm leading-[1.5] font-medium text-muted-foreground", labelClassName)}>
        {label}
      </dt>
      <dd className={cn("m-0 text-base leading-[1.5] text-foreground", valueClassName)}>{value}</dd>
    </div>
  );
}
