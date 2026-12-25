"use client";

import type { ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { TriangleAlert } from "lucide-react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import {
  modalBackdropClass,
  modalContentClass,
  modalDescriptionClass,
  modalPanelClass,
  modalTitleClass,
} from "../modal-styles";
import { usePortalScope } from "../usePortalScope";

/** Ask the person to confirm an action that cannot be undone, such as deleting a draft. */
export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
/** Renders a button that closes the dialog. Wrap a `Button` with `asChild`. */
export const AlertDialogCancel = AlertDialogPrimitive.Cancel;
/** Renders the confirming button. Wrap a `Button` with `asChild`. */
export const AlertDialogAction = AlertDialogPrimitive.Action;

const contentVariants = cva([modalContentClass, modalPanelClass, "gap-md"], {
  defaultVariants: { size: "default" },
  variants: {
    size: {
      default: "max-w-lg",
      sm: "max-w-xs",
    },
  },
});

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
        className={cn(modalBackdropClass, "motion-modal-scrim", portal.className)}
        {...portal.attributes}
      />
      <AlertDialogPrimitive.Content
        aria-modal="true"
        className={cn(contentVariants({ size }), className, portal.className)}
        data-size={size ?? "default"}
        data-slot="alert-dialog-content"
        {...portal.attributes}
      >
        <div className={cn("flex gap-lg", isSmall ? "flex-col items-center" : "items-start")}>
          {showMedia ? (
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-muted bg-[linear-gradient(145deg,color-mix(in_srgb,var(--primary)_10%,var(--muted)),var(--muted))] text-foreground shadow-xs"
              data-slot="alert-dialog-media"
            >
              {media ?? <TriangleAlert aria-hidden className="size-8" />}
            </div>
          ) : null}
          <div
            className={cn("flex min-w-0 flex-col gap-md", isSmall && "items-center text-center")}
          >
            <AlertDialogPrimitive.Title className={cn(modalTitleClass, "font-medium text-xl")}>
              {title}
            </AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className={modalDescriptionClass}>
              {description}
            </AlertDialogPrimitive.Description>
          </div>
        </div>
        {children ? (
          <div
            className={cn("flex flex-wrap gap-s", isSmall ? "[&>*]:flex-1" : "justify-end")}
            data-slot="alert-dialog-actions"
          >
            {children}
          </div>
        ) : null}
      </AlertDialogPrimitive.Content>
    </AlertDialogPrimitive.Portal>
  );
}
