import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

/** Title and description, with an optional action in the top corner. */
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid auto-rows-min items-start gap-xs has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className,
      )}
      data-slot="card-header"
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: Omit<ComponentProps<"h3">, "color">) {
  return (
    <Typography
      as="h3"
      className={cn("text-base font-semibold leading-5 wrap-anywhere", className)}
      data-slot="card-title"
      variant="inherit"
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: Omit<ComponentProps<"p">, "color">) {
  return (
    <Typography
      as="p"
      className={cn("text-sm leading-5 text-muted-foreground wrap-anywhere", className)}
      data-slot="card-description"
      variant="inherit"
      {...props}
    />
  );
}

export function CardAction({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      data-slot="card-action"
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("text-sm leading-5", className)} data-slot="card-body" {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex items-center gap-s", className)} data-slot="card-footer" {...props} />
  );
}
