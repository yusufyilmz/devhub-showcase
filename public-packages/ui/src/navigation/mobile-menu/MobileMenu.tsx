"use client";

import "./mobile-menu.css";

import type { ReactNode } from "react";

import { Menu, X } from "lucide-react";

import { Button } from "../../actions/button";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "../../overlays/popover";
import { cn } from "../../styles/cn";
import { navigationMenuShadow } from "../menu-styles";

export type MobileMenuProps = {
  /** Edge of the trigger used to position the panel. */
  align?: "start" | "center" | "end";
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name of the trigger, such as "Open menu". */
  label: string;
  /** Accessible name of the button that closes the panel. */
  closeLabel?: string;
  /** Heading shown at the top of the panel. */
  title?: string;
  /** Menu items, usually MenuItems with the vertical layout. */
  children: ReactNode;
  /** Primary action shown under the items, such as "Create CV". */
  footer?: ReactNode;
  className?: string;
};

/**
 * A menu button that opens a panel of links on small screens. Escape and outside clicks close it,
 * and focus returns to the trigger.
 */
export function MobileMenu({
  align = "end",
  open,
  onOpenChange,
  label,
  closeLabel = "Close menu",
  title = "Menu",
  children,
  footer,
  className,
}: MobileMenuProps) {
  return (
    <Popover modal onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger asChild>
        <Button aria-label={label} className="size-10" presentation="icon" variant="outline">
          <Menu aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        className={cn(
          "mobile-menu-presence relative flex max-h-[var(--radix-popover-content-available-height)] w-76 max-w-[calc(100vw-2*var(--spacing-md))] flex-col gap-md overflow-y-auto rounded-2xl border-0 bg-card p-md inset-ring inset-ring-border",
          navigationMenuShadow,
          "[&>p:first-child]:flex [&>p:first-child]:min-h-10 [&>p:first-child]:items-center [&>p:first-child]:pe-12 [&>p:first-child]:text-lg [&>p:first-child]:font-semibold",
          className,
        )}
        collisionPadding={16}
        title={title}
      >
        <PopoverClose asChild>
          <Button
            aria-label={closeLabel}
            className="absolute end-(--spacing-md) top-(--spacing-md) size-10"
            presentation="icon"
            size="sm"
            variant="outline"
          >
            <X aria-hidden="true" />
          </Button>
        </PopoverClose>
        {children}
        {footer ? <div className="flex flex-col gap-s">{footer}</div> : null}
      </PopoverContent>
    </Popover>
  );
}
