"use client";

import { type ComponentProps, type ReactNode, useId, useState } from "react";

import { cn } from "cn";

export type CardGroupVariant = "metrics" | "focus" | "expandable";

export type CardGroupProps = Omit<ComponentProps<"div">, "children"> & {
  /** Figma `group`. Metrics is an even grid, focus gives the first card two columns, expandable folds the rest. */
  group?: CardGroupVariant;
  /** Cards to group. For expandable, the first card stays visible and the rest fold away. */
  children: ReactNode[];
  /** Label for the toggle that opens the folded cards (expandable only). */
  expandLabel?: string;
  /** Start with the folded cards open (expandable only). */
  defaultOpen?: boolean;
};

const groupClasses: Record<CardGroupVariant, string> = {
  expandable: "flex flex-col gap-4",
  focus: "grid gap-4 md:grid-cols-3 [&>*:first-child]:md:col-span-2",
  metrics: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * Arranges a set of cards. Metrics, focus and expandable share one gap. Expandable uses a button
 * with `aria-expanded`, so keyboard and touch users open the same content as pointer users.
 */
export function CardGroup({
  children,
  className,
  defaultOpen = false,
  expandLabel = "Show more",
  group = "metrics",
  ...props
}: CardGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  const regionId = useId();
  const items = Array.isArray(children) ? children : [children];

  if (group !== "expandable") {
    return (
      <div
        className={cn(groupClasses[group], className)}
        data-group={group}
        data-slot="card-group"
        {...props}
      >
        {items}
      </div>
    );
  }

  const [first, ...rest] = items;
  return (
    <div
      className={cn(groupClasses.expandable, className)}
      data-group={group}
      data-slot="card-group"
      {...props}
    >
      {first}
      {rest.length > 0 ? (
        <>
          <button
            aria-controls={regionId}
            aria-expanded={open}
            className="self-start rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? "Show less" : expandLabel}
          </button>
          <div
            className={cn("flex flex-col gap-4", !open && "hidden")}
            hidden={!open}
            id={regionId}
          >
            {rest}
          </div>
        </>
      ) : null}
    </div>
  );
}
