"use client";

import type { ComponentProps, ReactNode } from "react";

import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "../../styles/cn";
import {
  modalBackdropClass,
  modalContentClass,
  modalDescriptionClass,
  modalTitleClass,
} from "../modal-styles";
import { panelEdgeClasses } from "../panel-styles";
import { usePortalScope } from "../usePortalScope";

export type DrawerDirection = "top" | "bottom" | "left" | "right";

/**
 * Root of a drawer. Pass `direction` here: vaul reads it from the root, not the content.
 * Moves focus into the drawer on open, which vaul leaves off by default.
 */
export function Drawer({
  autoFocus = true,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root autoFocus={autoFocus} {...props} />;
}
export const DrawerTrigger = DrawerPrimitive.Trigger;
export const DrawerClose = DrawerPrimitive.Close;

const drawerSizes: Record<DrawerDirection, string> = {
  bottom: "max-h-[85vh]",
  left: "w-3/4 max-w-sm",
  right: "w-3/4 max-w-sm",
  top: "max-h-[85vh]",
};

export type DrawerContentProps = {
  /** Visible title. Also the accessible name of the drawer. */
  title: string;
  /** Explains what the drawer controls. Also the accessible description. */
  description: string;
  /** Edge the content slides from. Must match the root `direction`. Defaults to bottom. */
  direction?: DrawerDirection;
  /** Shows the grab handle. Defaults to true for bottom drawers. */
  showHandle?: boolean;
  /** Action row rendered below the body. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * A panel that slides in from an edge of the screen. Vaul keeps focus inside, closes on Escape
 * and on an outside tap, and returns focus to the trigger. Portal content spreads the theme scope.
 */
export function DrawerContent({
  title,
  description,
  direction = "bottom",
  showHandle,
  actions,
  children,
  className,
}: DrawerContentProps) {
  const portal = usePortalScope();
  const handle = showHandle ?? direction === "bottom";
  return (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay
        className={cn(modalBackdropClass, "drawer-presence", portal.className)}
        {...portal.attributes}
      />
      <DrawerPrimitive.Content
        className={cn(
          modalContentClass,
          panelEdgeClasses[direction],
          drawerSizes[direction],
          "edge-panel gap-md border-transparent drawer-presence",
          className,
          portal.className,
        )}
        data-direction={direction}
        data-slot="drawer-content"
        {...portal.attributes}
      >
        {handle ? (
          <div
            aria-hidden
            className="mx-auto h-1 w-10 shrink-0 rounded-full bg-muted-foreground/42"
            data-slot="drawer-handle"
          />
        ) : null}
        <DrawerPrimitive.Title className={cn(modalTitleClass, "font-semibold text-base")}>
          {title}
        </DrawerPrimitive.Title>
        <DrawerPrimitive.Description className={modalDescriptionClass}>
          {description}
        </DrawerPrimitive.Description>
        {children ? <div className="text-sm">{children}</div> : null}
        {actions ? (
          <div className="flex justify-end gap-s" data-slot="drawer-actions">
            {actions}
          </div>
        ) : null}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  );
}
