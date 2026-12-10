"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { Drawer as DrawerPrimitive } from "vaul";

import { usePortalScope } from "../portal-scope";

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

const edgeClasses: Record<DrawerDirection, string> = {
  bottom: "inset-x-0 bottom-0 max-h-[85vh] rounded-t-xl border-t",
  left: "inset-y-0 left-0 w-3/4 max-w-sm rounded-r-xl border-r",
  right: "inset-y-0 right-0 w-3/4 max-w-sm rounded-l-xl border-l",
  top: "inset-x-0 top-0 max-h-[85vh] rounded-b-xl border-b",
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
        className={cn("fixed inset-0 z-50 bg-black/50 motion-drawer", portal.className)}
        {...portal.attributes}
      />
      <DrawerPrimitive.Content
        className={cn(
          "fixed z-50 flex flex-col gap-(--spacing-md) overflow-auto border-border bg-card p-(--spacing-lg) text-card-foreground shadow-lg outline-none motion-drawer",
          edgeClasses[direction],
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
            className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border"
            data-slot="drawer-handle"
          />
        ) : null}
        <DrawerPrimitive.Title className="font-semibold text-base text-foreground">
          {title}
        </DrawerPrimitive.Title>
        <DrawerPrimitive.Description className="text-muted-foreground text-sm">
          {description}
        </DrawerPrimitive.Description>
        {children ? <div className="text-sm">{children}</div> : null}
        {actions ? (
          <div className="flex justify-end gap-(--spacing-s)" data-slot="drawer-actions">
            {actions}
          </div>
        ) : null}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  );
}
