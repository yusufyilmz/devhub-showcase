"use client";

import type { ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { TriangleAlert } from "lucide-react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";

import { usePortalScope } from "../portal-scope";

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
/** Renders a button that closes the dialog. Wrap a `Button` with `asChild`. */
export const AlertDialogCancel = AlertDialogPrimitive.Cancel;
/** Renders the confirming button. Wrap a `Button` with `asChild`. */
export const AlertDialogAction = AlertDialogPrimitive.Action;

const contentVariants = cva(
  "fixed top-1/2 left-1/2 z-50 flex max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-(--spacing-md) overflow-auto rounded-xl border border-border bg-card p-(--spacing-lg) text-card-foreground shadow-lg outline-none motion-modal-panel",
  {
    defaultVariants: { size: "default" },
    variants: {
      size: {
        default: "max-w-lg",
        sm: "max-w-xs",
      },
    },
  },
);

export type AlertDialogContentProps = VariantProps<typeof contentVariants> & {
  /** Visible title. Also the accessible name of the dialog. */
  title: string;
  /** Explains the consequence of the action. Also the accessible description. */
  description: string;
  /** Shows the media icon above the title. */
  showMedia?: boolean;
  /** Replaces the default alert icon when `showMedia` is set. */
  media?: ReactNode;
  /** Action buttons, usually one `AlertDialogCancel` and one `AlertDialogAction`. */
  children?: ReactNode;
  className?: string;
};

/**
 * A modal that interrupts to confirm a destructive or irreversible action. Radix keeps focus
 * inside. Cancel, Escape or the confirming action dismiss it. The backdrop is inert.
 */
export function AlertDialogContent({
  title,
  description,
  showMedia = false,
  media,
  size,
  children,
  className,
}: AlertDialogContentProps) {
  const portal = usePortalScope();
  const isSmall = size === "sm";
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay
        className={cn("fixed inset-0 z-50 bg-black/50 motion-modal-scrim", portal.className)}
        {...portal.attributes}
      />
      <AlertDialogPrimitive.Content
        aria-modal="true"
        className={cn(contentVariants({ size }), className, portal.className)}
        data-size={size ?? "default"}
        data-slot="alert-dialog-content"
        {...portal.attributes}
      >
        <div
          className={cn(
            "flex gap-(--spacing-lg)",
            isSmall ? "flex-col items-center" : "items-start",
          )}
        >
          {showMedia ? (
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-md bg-muted text-foreground"
              data-slot="alert-dialog-media"
            >
              {media ?? <TriangleAlert aria-hidden className="size-8" />}
            </div>
          ) : null}
          <div
            className={cn(
              "flex min-w-0 flex-col gap-(--spacing-md)",
              isSmall && "items-center text-center",
            )}
          >
            <AlertDialogPrimitive.Title className="font-medium text-xl text-foreground">
              {title}
            </AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className="text-muted-foreground text-sm">
              {description}
            </AlertDialogPrimitive.Description>
          </div>
        </div>
        {children ? (
          <div
            className={cn(
              "flex flex-wrap gap-(--spacing-s)",
              isSmall ? "[&>*]:flex-1" : "justify-end",
            )}
            data-slot="alert-dialog-actions"
          >
            {children}
          </div>
        ) : null}
      </AlertDialogPrimitive.Content>
    </AlertDialogPrimitive.Portal>
  );
}
