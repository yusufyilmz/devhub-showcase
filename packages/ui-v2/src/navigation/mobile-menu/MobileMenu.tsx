"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { Menu } from "lucide-react";

import { IconButton } from "../../actions/icon-button";
import { Popover, PopoverContent, PopoverTrigger } from "../../overlays/popover";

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
  title,
  children,
  footer,
  className,
}: MobileMenuProps) {
  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger asChild>
        <IconButton aria-label={label} variant="outline">
          <Menu aria-hidden="true" />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className={cn("flex w-76 flex-col gap-4 p-4", className)}
        title={title}
      >
        {children}
        {footer ? <div className="flex flex-col gap-2 pt-2">{footer}</div> : null}
      </PopoverContent>
    </Popover>
  );
}
