import type { ReactNode } from "react";

import { cn } from "../../styles/cn";
import { SectionHeading, type SectionHeadingProps } from "../section-heading";

export type SectionHeaderLayout = "stacked" | "inline" | "compact";

export type SectionHeaderProps = Omit<SectionHeadingProps, "actions" | "layout"> & {
  /** Buttons or links placed beside or below the heading. */
  actions?: ReactNode;
  /**
   * `stacked` puts actions below the heading, `inline` puts them beside it on wide screens,
   * and `compact` stacks actions full width for narrow columns.
   */
  layout?: SectionHeaderLayout;
};

const wrapperClasses = {
  compact: "flex-col",
  inline: "flex-row flex-wrap items-center justify-between",
  stacked: "flex-col",
} satisfies Record<SectionHeaderLayout, string>;

const actionClasses = {
  compact: "w-full flex-col items-stretch",
  inline: "flex-wrap items-center justify-end",
  stacked: "flex-wrap items-center",
} satisfies Record<SectionHeaderLayout, string>;

/** Pair a section heading with stacked, inline or compact actions. */
export function SectionHeader({
  actions,
  className,
  layout = "stacked",
  ...heading
}: SectionHeaderProps) {
  return (
    <div
      className={cn("flex min-w-0 gap-lg", wrapperClasses[layout], className)}
      data-layout={layout}
    >
      <div className={cn("min-w-0", layout === "inline" && "flex-1")}>
        <SectionHeading {...heading} />
      </div>
      {actions && <div className={cn("flex min-w-0 gap-sm", actionClasses[layout])}>{actions}</div>}
    </div>
  );
}
