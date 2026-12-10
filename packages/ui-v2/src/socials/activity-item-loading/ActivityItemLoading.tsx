import { cn } from "cn";

import { Skeleton } from "../../feedback/skeleton";

export type ActivityItemLoadingProps = {
  className?: string;
  /** Announced once to assistive tech, such as "Loading notifications". */
  label?: string;
};

/**
 * A placeholder row shaped like ActivityItem while its content loads. The shapes
 * pulse only while this component is mounted; reduced motion makes them static.
 */
export function ActivityItemLoading({
  className,
  label = "Loading activity",
}: ActivityItemLoadingProps) {
  return (
    <div
      aria-label={label}
      className={cn(
        "flex w-full items-center gap-(--spacing-sm) rounded-md px-(--spacing-s) py-(--spacing-sm)",
        className,
      )}
      data-slot="activity-item-loading"
      role="status"
    >
      <Skeleton className="size-10 shrink-0 bg-border/35" shape="circle" />
      <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-s)">
        <Skeleton className="h-3 w-full rounded-md bg-border/35" />
        <Skeleton className="h-2 w-[100px] max-w-full rounded-md bg-border/35" />
      </div>
    </div>
  );
}
