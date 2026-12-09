import type * as React from "react";

import { cn } from "cn";
import { Slot } from "radix-ui";

const accentBackdropClassName =
  "border-[color-mix(in_srgb,var(--card-accent,var(--primary))_28%,var(--border))] bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--card-accent,var(--primary))_28%,transparent),transparent_68%),linear-gradient(145deg,var(--card)_12%,color-mix(in_srgb,var(--card)_78%,var(--card-accent,var(--primary))))]";

function Card({
  asChild = false,
  backdrop,
  className,
  interactive = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean;
  backdrop?: "accent";
  interactive?: boolean;
}) {
  const Component = asChild ? Slot.Root : "div";
  return (
    <Component
      className={cn(
        "relative flex flex-col gap-6 rounded-2xl border bg-card py-6 text-card-foreground shadow-sm",
        backdrop === "accent" && accentBackdropClassName,
        interactive &&
          "transition-[background-color,border-color,box-shadow,translate] duration-theme ease-theme hover:border-primary/40 hover:bg-accent/35 hover:shadow-md focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:hover:-translate-y-0.5",
        className,
      )}
      data-backdrop={backdrop}
      data-slot="card"
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      data-slot="card-header"
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("leading-none font-semibold", className)}
      data-slot="card-title"
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("text-sm text-muted-foreground", className)}
      data-slot="card-description"
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      data-slot="card-action"
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("px-6", className)} data-slot="card-content" {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      data-slot="card-footer"
      {...props}
    />
  );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
