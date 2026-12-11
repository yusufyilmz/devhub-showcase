import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type EmptyStateProps = Omit<ComponentProps<"div">, "title"> & {
  /** Optional symbol shown in a tinted tile. Decorative: the title carries the meaning. */
  icon?: ReactNode;
  /** Short heading that says what is missing. */
  title: ReactNode;
  /** Explains what to do next. */
  description?: ReactNode;
  /** Optional call to action, usually a Button. */
  actions?: ReactNode;
};

/** A message for a section or list with no content yet. It has no motion by default. */
export function EmptyState({
  className,
  icon,
  title,
  description,
  actions,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn("flex flex-col items-start gap-4 p-6", className)}
      data-slot="empty-state"
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-2xl border border-border bg-primary/10 p-3 text-primary shadow-sm [&_svg]:size-6"
          data-slot="empty-state-icon"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex flex-col gap-2">
        <h3 className="font-medium text-foreground text-lg leading-[23px]">{title}</h3>
        {description ? (
          <p className="text-muted-foreground text-sm leading-[18px]">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}
