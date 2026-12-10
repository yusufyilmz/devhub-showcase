"use client";

import type { ReactNode } from "react";

import { cn } from "cn";

import { ListContext, type ListStyle } from "./ListContext";

export type ListProps = {
  children: ReactNode;
  className?: string;
  /** Draws a rule between items. */
  divider?: boolean;
  /** Tightens spacing and text size for dense content. */
  density?: "default" | "compact";
  /** Removes the frame and shadow. */
  noBorder?: boolean;
  /** Marker drawn before each item. "disc" uses the ListItem disc element. */
  listStyle?: ListStyle;
};

const markerClassName: Record<ListStyle, string> = {
  circle: "list-[circle] ps-(--spacing-md)",
  decimal: "list-decimal ps-(--spacing-md)",
  disc: "list-none flex flex-col gap-(--spacing-s)",
  none: "list-none",
  square: "list-[square] ps-(--spacing-md)",
};

const framedClassName = "overflow-y-auto overflow-x-hidden pl-2 rounded-lg shadow-md";

/** A list of items. Put ListItem children inside it. */
export function List({
  children,
  className,
  divider = false,
  density = "default",
  noBorder = true,
  listStyle = "disc",
}: ListProps) {
  return (
    <ListContext.Provider value={{ listStyle }}>
      <ul
        className={cn(
          noBorder ? "border-none shadow-none" : framedClassName,
          divider && "divide-y divide-border",
          density === "compact" && "text-sm marker:text-muted-foreground",
          density === "compact" && listStyle !== "disc" && "grid gap-(--spacing-s)",
          density === "compact" && listStyle !== "none" && "pl-(--spacing-md)",
          markerClassName[listStyle],
          className,
        )}
        data-list-density={density}
      >
        {children}
      </ul>
    </ListContext.Provider>
  );
}
