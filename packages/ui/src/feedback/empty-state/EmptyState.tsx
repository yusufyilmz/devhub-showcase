import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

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
      className={cn("flex flex-col items-start gap-md p-lg", className)}
      data-slot="empty-state"
      {...props}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-2xl border border-border bg-primary/10 p-sm text-primary shadow-sm [&_svg]:size-6"
          data-slot="empty-state-icon"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex flex-col gap-s">
        <Typography
          as="h3"
          className="font-medium text-foreground text-lg leading-5.75"
          variant="inherit"
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            as="p"
            className="text-muted-foreground text-sm leading-4.5"
            variant="inherit"
          >
            {description}
          </Typography>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-s">{actions}</div> : null}
    </div>
  );
}
