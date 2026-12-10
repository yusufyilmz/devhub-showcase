"use client";

import type { ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { usePortalScope } from "../portal-scope";

export type SheetSide = "top" | "right" | "bottom" | "left";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

const contentVariants = cva(
  "fixed z-50 flex flex-col gap-(--spacing-md) overflow-auto border-border bg-card p-(--spacing-lg) text-card-foreground shadow-lg outline-none motion-slide",
  {
    defaultVariants: { side: "right" },
    variants: {
      side: {
        bottom: "inset-x-0 bottom-0 max-h-[75vh] border-t",
        left: "inset-y-0 left-0 h-full w-72 max-w-[85vw] border-r",
        right: "inset-y-0 right-0 h-full w-72 max-w-[85vw] border-l",
        top: "inset-x-0 top-0 max-h-[75vh] border-b",
      },
    },
  },
);

export type SheetContentProps = VariantProps<typeof contentVariants> & {
  /** Visible title. Also the accessible name of the sheet. */
  title: string;
  /** Explains what the sheet controls. Also the accessible description. */
  description?: string;
  /** Shows the close button in the top corner. Defaults to true. */
  showCloseButton?: boolean;
  /** Action row rendered below the body. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * A panel anchored to one edge of the window. Radix traps focus, closes on Escape or an outside
 * click, and returns focus to the trigger. Portal content spreads the theme scope.
 */
export function SheetContent({
  title,
  description,
  showCloseButton = true,
  side = "right",
  actions,
  children,
  className,
}: SheetContentProps) {
  const portal = usePortalScope();
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn("fixed inset-0 z-50 bg-foreground/40 motion-fade", portal.className)}
        {...portal.attributes}
      />
      <DialogPrimitive.Content
        className={cn(contentVariants({ side }), className, portal.className)}
        data-side={side}
        data-slot="sheet-content"
        {...portal.attributes}
      >
        <div className="flex items-start justify-between gap-(--spacing-sm)">
          <div className="flex min-w-0 flex-col gap-(--spacing-s)">
            <DialogPrimitive.Title className="font-semibold text-base text-foreground">
              {title}
            </DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className="text-muted-foreground text-sm">
                {description}
              </DialogPrimitive.Description>
            ) : null}
          </div>
          {showCloseButton ? (
            <DialogPrimitive.Close
              aria-label="Close"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden className="size-4" />
            </DialogPrimitive.Close>
          ) : null}
        </div>
        {children ? <div className="text-sm">{children}</div> : null}
        {actions ? (
          <div className="flex justify-end gap-(--spacing-s)" data-slot="sheet-actions">
            {actions}
          </div>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
