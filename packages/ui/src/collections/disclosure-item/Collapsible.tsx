"use client";

import type { ComponentProps, ReactNode } from "react";

import { ChevronDown } from "lucide-react";
import { Collapsible as CollapsiblePrimitive } from "radix-ui";

import { cn } from "@shared/theme/cn";

/** A single disclosure: a card with a trigger that shows or hides its content. */
export function Collapsible({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return (
    <CollapsiblePrimitive.Root
      className={cn(
        "flex flex-col gap-sm rounded-lg border border-border bg-card px-sm py-s text-card-foreground",
        className,
      )}
      data-slot="collapsible"
      {...props}
    />
  );
}

export type CollapsibleTriggerProps = ComponentProps<typeof CollapsiblePrimitive.Trigger> & {
  children: ReactNode;
};

/** The label button. Its chevron turns when the content is open. */
export function CollapsibleTrigger({ className, children, ...props }: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between gap-sm rounded-sm text-left font-medium text-foreground text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      data-slot="collapsible-trigger"
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-[calc(var(--transition-base)*var(--motion-scale,1))] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      />
    </CollapsiblePrimitive.Trigger>
  );
}

/** The content revealed by the trigger. Unmounted while closed. */
export function CollapsibleContent({
  className,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content
      className={cn(
        "flex flex-col gap-sm overflow-hidden text-muted-foreground text-sm motion-expand",
        className,
      )}
      data-slot="collapsible-content"
      {...props}
    />
  );
}
