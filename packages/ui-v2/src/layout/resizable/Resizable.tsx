"use client";

import type { ReactNode } from "react";
import { Group, type Layout, Panel, Separator } from "react-resizable-panels";

import { cn } from "cn";
import { GripVerticalIcon } from "lucide-react";

export type ResizableOrientation = "horizontal" | "vertical";
/** `default` gives the first panel a narrow share; `resized` splits the space evenly. */
export type ResizableSplit = "default" | "resized";

export type ResizableProps = {
  className?: string;
  /** Content of the first panel: a sidebar, navigation or the left column. */
  first: ReactNode;
  /** Content of the second panel. */
  second: ReactNode;
  /** Accessible name for the drag separator. Required, because it is a focusable control. */
  handleLabel: string;
  disabled?: boolean;
  /** Shows the grip on the separator. Default: true. */
  withHandle?: boolean;
  orientation?: ResizableOrientation;
  split?: ResizableSplit;
  /** Called with the new percentage layout while the separator moves. */
  onLayoutChange?: (layout: Layout) => void;
};

const splitLayouts: Record<ResizableSplit, Layout> = {
  default: { first: 33, second: 67 },
  resized: { first: 50, second: 50 },
};

const groupClass = "flex h-full w-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col";

const separatorClass = [
  "relative flex shrink-0 items-center justify-center bg-card outline-none",
  "before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:w-px before:-translate-x-1/2 before:bg-border",
  "focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
  "data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:w-full",
  "data-[orientation=horizontal]:before:inset-x-0 data-[orientation=horizontal]:before:inset-y-auto",
  "data-[orientation=horizontal]:before:h-px data-[orientation=horizontal]:before:w-full",
  "data-[orientation=horizontal]:before:translate-x-0 data-[orientation=vertical]:w-3",
].join(" ");

/**
 * Two panels with a draggable separator. Keyboard arrows move the separator too.
 * The first panel keeps its content visible at narrow widths.
 */
export function Resizable({
  className,
  first,
  second,
  handleLabel,
  disabled = false,
  withHandle = true,
  orientation = "horizontal",
  split = "default",
  onLayoutChange,
}: ResizableProps) {
  /** The bar runs across the panels: a vertical group has horizontal bars. */
  const barOrientation: ResizableOrientation =
    orientation === "horizontal" ? "vertical" : "horizontal";

  return (
    <Group
      className={cn(groupClass, className)}
      data-orientation={orientation}
      data-slot="resizable"
      data-split={split}
      defaultLayout={splitLayouts[split]}
      disabled={disabled}
      onLayoutChange={onLayoutChange}
      orientation={orientation}
    >
      <Panel
        className="min-h-0 min-w-0 bg-muted"
        defaultSize={splitLayouts[split].first}
        id="first"
        minSize={10}
      >
        {first}
      </Panel>
      <Separator
        aria-label={handleLabel}
        className={cn(separatorClass, !disabled && "hover:before:bg-primary")}
        data-orientation={barOrientation}
        data-slot="resizable-handle"
        disabled={disabled}
      >
        {withHandle ? (
          <span
            aria-hidden="true"
            className="group z-10 flex h-[18px] w-3 items-center justify-center rounded-sm border border-border bg-card text-muted-foreground shadow-xs data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:w-[18px]"
            data-orientation={barOrientation}
          >
            <GripVerticalIcon className="size-2.5 group-data-[orientation=horizontal]:rotate-90" />
          </span>
        ) : null}
      </Separator>
      <Panel
        className="min-h-0 min-w-0"
        defaultSize={splitLayouts[split].second}
        id="second"
        minSize={10}
      >
        {second}
      </Panel>
    </Group>
  );
}
