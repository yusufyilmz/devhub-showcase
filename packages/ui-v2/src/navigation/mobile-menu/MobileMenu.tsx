"use client";

import "./mobile-menu.css";

import type { ReactNode } from "react";

import { cn } from "cn";
import { Menu, X } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "../../overlays/popover";

export type MobileMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name of the trigger, such as "Open menu". */
  label: string;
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
  open,
  onOpenChange,
  label,
  title = "Menu",
  children,
  footer,
  className,
}: MobileMenuProps) {
  return (
    <Popover modal onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger asChild>
        <IconButton aria-label={label} variant="outline">
          <Menu aria-hidden="true" />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className={cn(
          "mobile-menu-presence relative flex max-h-[var(--radix-popover-content-available-height)] w-76 max-w-[calc(100vw-2*var(--spacing-md))] flex-col gap-md overflow-y-auto rounded-xl p-md",
          "[&>p:first-child]:flex [&>p:first-child]:min-h-7 [&>p:first-child]:items-center [&>p:first-child]:pe-9 [&>p:first-child]:font-semibold",
          className,
        )}
        title={title}
      >
        <PopoverClose asChild>
          <IconButton
            aria-label="Close menu"
            className="absolute end-md top-md"
            size="sm"
            variant="outline"
          >
            <X aria-hidden="true" />
          </IconButton>
        </PopoverClose>
        {children}
        {footer ? <div className="flex flex-col gap-2 pt-2">{footer}</div> : null}
      </PopoverContent>
    </Popover>
  );
}
