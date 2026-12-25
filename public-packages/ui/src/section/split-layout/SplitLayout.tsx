import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../styles/cn";

export type SplitLayoutVariant = "aside-left" | "aside-right" | "stacked";

export interface SplitLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Side content such as a SectionHeader. Stays first in reading order on narrow screens. */
  aside?: ReactNode;
  /** Main content, usually a SectionContent. */
  children?: ReactNode;
  /** `aside-left` and `aside-right` split the width on tablet and up. `stacked` always stacks. */
  layout?: SplitLayoutVariant;
}

const layoutClasses = {
  "aside-left": "grid grid-cols-1 items-start md:grid-cols-[21.25rem_minmax(0,1fr)] gap-2xl",
  "aside-right": "grid grid-cols-1 items-start md:grid-cols-[minmax(0,1fr)_21.25rem] gap-2xl",
  stacked: "flex flex-col gap-lg",
} satisfies Record<SplitLayoutVariant, string>;

/** Place side content beside main content from tablet width, or stack them. */
export function SplitLayout({
  aside,
  children,
  className,
  layout = "aside-left",
  ...props
}: SplitLayoutProps) {
  const asideFirst = layout === "aside-right";
  return (
    <div
      {...props}
      className={cn("min-w-0", layoutClasses[layout], className)}
      data-layout={layout}
    >
      {aside && (
        <div className={cn("min-w-0", asideFirst && "md:order-2")} data-slot="aside">
          {aside}
        </div>
      )}
      {children && (
        <div className={cn("min-w-0", asideFirst && "md:order-1")} data-slot="content">
          {children}
        </div>
      )}
    </div>
  );
}
