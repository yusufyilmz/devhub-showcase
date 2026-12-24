import type { ReactNode } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@mystudio/ui/popover";

export type InlineAnchor = Pick<DOMRect, "height" | "left" | "top" | "width">;

export type InlinePopoverProps = {
  /** Where the clicked content sits in the window. */
  anchor: InlineAnchor;
  title: string;
  close: () => void;
  children: ReactNode;
};

/** A panel beside clicked canvas content, which stays outlined while it is open. */
export function InlinePopover({ anchor, title, close, children }: InlinePopoverProps) {
  return (
    <Popover onOpenChange={(open) => !open && close()} open>
      <PopoverTrigger asChild>
        <button
          aria-label={title}
          className="pointer-events-none fixed rounded-sm outline-2 outline-primary"
          style={{
            height: anchor.height,
            left: anchor.left,
            top: anchor.top,
            width: anchor.width,
          }}
          tabIndex={-1}
          type="button"
        />
      </PopoverTrigger>
      <PopoverContent collisionPadding={12} title={title}>
        {children}
      </PopoverContent>
    </Popover>
  );
}
