import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type ContentItemLayout = "stack" | "row";

export type ContentItemProps = ComponentProps<"div"> & {
  /** Stack places leading media above content; row places it beside. Matches Figma `Layout`. */
  layout?: ContentItemLayout;
  /** Optional media or icon (Figma `Leading` slot, shown by `showLeading`). */
  leading?: ReactNode;
  /** Main content (Figma `Content` slot). */
  children?: ReactNode;
  /** Optional actions (Figma `Actions` slot, shown by `showActions`). */
  actions?: ReactNode;
  showLeading?: boolean;
  showActions?: boolean;
};

export function ContentItem({
  actions,
  children,
  className,
  layout = "stack",
  leading,
  showActions = true,
  showLeading = true,
  ...props
}: ContentItemProps) {
  const hasLeading = showLeading && leading != null;
  const hasActions = showActions && actions != null;
  return (
    <div
      className={cn(
        "flex min-w-0 gap-3",
        layout === "row" ? "flex-row items-start" : "flex-col",
        className,
      )}
      data-layout={layout}
      data-slot="content-item"
      {...props}
    >
      {hasLeading ? (
        <div className="shrink-0" data-slot="content-item-leading">
          {leading}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-2" data-slot="content-item-content">
        {children}
        {hasActions ? (
          <div className="flex flex-wrap items-center gap-2" data-slot="content-item-actions">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}
