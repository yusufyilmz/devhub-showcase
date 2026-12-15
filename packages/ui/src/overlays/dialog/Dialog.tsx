"use client";

import type { ReactNode } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@shared/theme/cn";

import {
  modalBackdropClass,
  modalCloseClass,
  modalContentClass,
  modalDescriptionClass,
  modalPanelClass,
  modalTitleClass,
} from "../modal-styles";
import { usePortalScope } from "../portal-scope";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.DialogTitle;

const contentVariants = cva([modalContentClass, modalPanelClass, "gap-sm"], {
  defaultVariants: { size: "md" },
  variants: {
    size: {
      lg: "max-w-3xl",
      md: "max-w-lg",
      sm: "max-w-sm",
    },
  },
});

export type DialogContentProps = VariantProps<typeof contentVariants> & {
  /** Override focus restoration when the opener is outside DialogTrigger. */
  onCloseAutoFocus?: DialogPrimitive.DialogContentProps["onCloseAutoFocus"];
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
  /** Optional styling for the body, e.g. independent scrolling. */
  bodyClassName?: string;
  className?: string;
};

/**
 * A modal dialog. Radix traps focus, closes on Escape or outside click, and returns focus to the trigger.
 * Portal content spreads the theme scope so it keeps the scope of the page that opened it.
 */
export function DialogContent({
  onCloseAutoFocus,
  title,
  description,
  showDescription = true,
  showCloseButton = true,
  actions,
  bodyClassName,
  children,
  size,
  className,
}: DialogContentProps) {
  const scope = usePortalScope();
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className={cn(modalBackdropClass, "motion-modal-scrim", scope.className)}
        {...scope.attributes}
      />
      <DialogPrimitive.Content
        className={cn(contentVariants({ size }), className, scope.className)}
        data-size={size ?? "md"}
        data-slot="dialog-content"
        onCloseAutoFocus={onCloseAutoFocus}
        {...(!description && { "aria-describedby": undefined })}
        {...scope.attributes}
      >
        <div className={cn("flex min-w-0 flex-col gap-s", showCloseButton && "pr-10")}>
          <DialogPrimitive.Title className={cn(modalTitleClass, "font-semibold text-xl")}>
            {title}
          </DialogPrimitive.Title>
          {description ? (
            <DialogPrimitive.Description
              className={cn(modalDescriptionClass, !showDescription && "sr-only")}
            >
              {description}
            </DialogPrimitive.Description>
          ) : null}
        </div>
        {showCloseButton ? (
          <DialogPrimitive.Close
            aria-label="Close"
            className={cn(modalCloseClass, "absolute top-(--spacing-md) right-(--spacing-md)")}
          >
            <X aria-hidden className="size-4" />
          </DialogPrimitive.Close>
        ) : null}
        {children ? (
          <div
            className={cn(
              "rounded-xl bg-muted bg-[linear-gradient(145deg,var(--card),transparent)] p-sm text-sm",
              bodyClassName,
            )}
          >
            {children}
          </div>
        ) : null}
        {actions ? (
          <div className="flex flex-wrap justify-end gap-s" data-slot="dialog-actions">
            {actions}
          </div>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
