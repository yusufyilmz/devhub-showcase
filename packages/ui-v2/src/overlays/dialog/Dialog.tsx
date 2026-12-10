"use client";

import type { ReactNode } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { X } from "lucide-react";

import { useThemeScope } from "../../theme/theme-scope/context";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

const contentVariants = cva(
  "fixed top-1/2 left-1/2 z-50 flex max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-(--spacing-sm) overflow-auto rounded-xl border border-border bg-card p-(--spacing-lg) text-card-foreground shadow-lg outline-none motion-reveal",
  {
    defaultVariants: { size: "md" },
    variants: {
      size: {
        lg: "max-w-2xl",
        md: "max-w-lg",
        sm: "max-w-sm",
      },
    },
  },
);

export type DialogContentProps = VariantProps<typeof contentVariants> & {
  /** Visible title. Also the accessible name of the dialog. */
  title: string;
  description?: string;
  /** Hide the description visually while keeping it for assistive technology. Defaults to true. */
  showDescription?: boolean;
  /** Show the close button. Defaults to true. */
  showCloseButton?: boolean;
  /** Action row rendered below the body. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * A modal dialog. Radix traps focus, closes on Escape or outside click, and returns focus to the trigger.
 * Portal content spreads the theme scope so it keeps the scope of the page that opened it.
 */
export function DialogContent({
  title,
  description,
  showDescription = true,
  showCloseButton = true,
  actions,
  children,
  size,
  className,
}: DialogContentProps) {
  const scope = useThemeScope();
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-50 bg-foreground/40 motion-fade"
        {...scope}
      />
      <DialogPrimitive.Content
        className={cn(contentVariants({ size }), className)}
        data-size={size ?? "md"}
        data-slot="dialog-content"
        {...scope}
      >
        <div className="flex items-start justify-between gap-(--spacing-sm)">
          <div className="flex min-w-0 flex-col gap-(--spacing-s)">
            <DialogPrimitive.Title className="font-semibold text-xl text-foreground">
              {title}
            </DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description
                className={cn("text-muted-foreground text-sm", !showDescription && "sr-only")}
              >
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
        {children ? (
          <div className="rounded-xl bg-muted p-(--spacing-sm) text-sm">{children}</div>
        ) : null}
        {actions ? (
          <div className="flex justify-end gap-(--spacing-s)" data-slot="dialog-actions">
            {actions}
          </div>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
