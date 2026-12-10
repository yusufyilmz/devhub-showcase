import type { ReactNode } from "react";

import { cn } from "cn";

export type DetailFactProps = {
  /** Short name for the value, such as "Published". */
  label: ReactNode;
  /** The value itself. */
  value: ReactNode;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
};

/** A labeled value for metadata. Place several in a row or a stacked group. */
export function DetailFact({
  className,
  label,
  labelClassName,
  value,
  valueClassName,
}: DetailFactProps) {
  return (
    <div className={cn("grid min-w-0 gap-(--spacing-xs) wrap-anywhere", className)}>
      <dt className={cn("text-sm leading-[1.5] font-medium text-muted-foreground", labelClassName)}>
        {label}
      </dt>
      <dd className={cn("m-0 text-base leading-[1.5] text-foreground", valueClassName)}>{value}</dd>
    </div>
  );
}
