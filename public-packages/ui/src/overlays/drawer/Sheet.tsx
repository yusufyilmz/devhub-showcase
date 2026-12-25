"use client";

import type { ReactNode } from "react";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import {
  modalBackdropClass,
  modalCloseClass,
  modalContentClass,
  modalDescriptionClass,
  modalTitleClass,
} from "../modal-styles";
import { panelEdgeClasses } from "../panel-styles";
import { usePortalScope } from "../usePortalScope";

export type SheetSide = "top" | "right" | "bottom" | "left";

/** Show a side panel for a longer task while the rest of the page stays visible. */
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

const sheetSizes: Record<SheetSide, string> = {
  bottom: "max-h-[75vh]",
  left: "h-full w-72 max-w-[85vw]",
  right: "h-full w-72 max-w-[85vw]",
  top: "max-h-[75vh]",
};

export type SheetContentProps = {
  side?: SheetSide | null;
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
        className={cn(modalBackdropClass, "sheet-backdrop", portal.className)}
        {...portal.attributes}
      />
      <DialogPrimitive.Content
        className={cn(
          modalContentClass,
          side && [panelEdgeClasses[side], sheetSizes[side]],
          "edge-panel gap-md border-transparent sheet-presence",
          className,
          portal.className,
        )}
        data-side={side}
        data-slot="sheet-content"
        {...portal.attributes}
      >
        <div className="flex items-start justify-between gap-sm">
          <div className="flex min-w-0 flex-col gap-s">
            <DialogPrimitive.Title className={cn(modalTitleClass, "font-semibold text-base")}>
              {title}
            </DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className={modalDescriptionClass}>
                {description}
              </DialogPrimitive.Description>
            ) : null}
          </div>
          {showCloseButton ? (
            <DialogPrimitive.Close aria-label="Close" className={modalCloseClass}>
              <X aria-hidden className="size-4" />
            </DialogPrimitive.Close>
          ) : null}
        </div>
        {children ? <div className="text-sm">{children}</div> : null}
        {actions ? (
          <div className="flex justify-end gap-s" data-slot="sheet-actions">
            {actions}
          </div>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
