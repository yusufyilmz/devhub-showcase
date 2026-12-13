"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { Collapsible as CollapsiblePrimitive } from "radix-ui";

function Collapsible({ ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return <CollapsiblePrimitive.CollapsibleTrigger data-slot="collapsible-trigger" {...props} />;
}

function CollapsibleContent({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return <CollapsiblePrimitive.CollapsibleContent data-slot="collapsible-content" {...props} />;
}

type CollapsiblePanelProps = Omit<
  React.ComponentProps<typeof CollapsiblePrimitive.Root>,
  "children"
> & {
  children: ReactNode;
  label: string;
};

/** Card-style disclosure: label row with a chevron, content revealed below. */
function CollapsiblePanel({ children, className, label, ...props }: CollapsiblePanelProps) {
  return (
    <Collapsible
      className={cn(
        "flex flex-col gap-(--spacing-sm) rounded-lg border border-border bg-card px-(--spacing-sm) py-(--spacing-s)",
        className,
      )}
      data-slot="collapsible-panel"
      {...props}
    >
      <CollapsibleTrigger className="group flex w-full items-center gap-(--spacing-s) rounded-sm text-left text-sm font-medium text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
        <span className="min-w-0 flex-1">{label}</span>
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="text-sm text-muted-foreground">{children}</CollapsibleContent>
    </Collapsible>
  );
}

export { Collapsible, CollapsibleContent, CollapsiblePanel, CollapsibleTrigger };
