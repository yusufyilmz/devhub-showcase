"use client";

import type * as React from "react";

import { cn } from "cn";
import { Tooltip as TooltipPrimitive } from "radix-ui";

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

type TooltipRootProps = React.ComponentProps<typeof TooltipPrimitive.Root>;

type TooltipProps = {
  children: React.ReactNode;
  title: React.ReactNode;
  side?: React.ComponentProps<typeof TooltipPrimitive.Content>["side"];
  sideOffset?: number;
  disabled?: boolean;
  contentClassName?: string;
};

/** Self-contained hint: `<Tooltip title="Hint"><Button /></Tooltip>`. Owns its provider. */
function TooltipHint({
  children,
  title,
  side = "top",
  sideOffset = 6,
  disabled = false,
  contentClassName,
}: TooltipProps) {
  if (!title) return <>{children}</>;

  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" open={disabled ? false : undefined}>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent className={contentClassName} side={side} sideOffset={sideOffset}>
          {title}
        </TooltipContent>
      </TooltipPrimitive.Root>
    </TooltipProvider>
  );
}

/**
 * Either the title hint (`<Tooltip title="…">`) or the composed Radix root
 * (`<Tooltip><TooltipTrigger/><TooltipContent/></Tooltip>`). Both forms wrap
 * their own provider, so callers no longer need a `TooltipProvider` above them.
 */
function Tooltip(props: TooltipProps | (TooltipRootProps & { title?: never })) {
  if ("title" in props) {
    return <TooltipHint {...(props as TooltipProps)} />;
  }

  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...(props as TooltipRootProps)} />
    </TooltipProvider>
  );
}

function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        className={cn(
          "z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className,
        )}
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
