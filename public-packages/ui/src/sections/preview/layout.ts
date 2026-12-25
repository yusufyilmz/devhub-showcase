import type { CSSProperties } from "react";

import type { ContentGroupLayout } from "../../section/content-group";

export function columns(left: number) {
  return `minmax(0,${left}fr) minmax(0,${100 - left}fr)`;
}
export function splitStyle(
  left: number,
  gap: string,
): CSSProperties & { "--columns": string; "--track-gap": string } {
  return { "--columns": columns(left), "--track-gap": gap, gap };
}

export const groupGaps = {
  8: "var(--spacing-s)",
  16: "var(--spacing-md)",
  24: "var(--spacing-lg)",
  32: "var(--spacing-xl)",
};

type Group = {
  collection?: string;
  layout: ContentGroupLayout;
  smallScreens?: "keep" | "stack";
  gap?: keyof typeof groupGaps;
  leftPercent?: number;
  minHeight?: number;
  alignment?: "left" | "center" | "right";
};

function groupClass({ collection, layout, smallScreens }: Group, split: boolean, count: number) {
  const keep = smallScreens === "keep";
  if (split)
    return keep
      ? "grid grid-cols-(--columns)"
      : "grid grid-cols-1 @min-[48rem]:grid-cols-(--columns)";
  if (!collection && layout === "row" && count > 2)
    return keep
      ? "flex-row [&>*]:min-w-0 [&>*]:flex-1"
      : "@min-[48rem]:flex-row @min-[48rem]:[&>*]:min-w-0 @min-[48rem]:[&>*]:flex-1";
  if (!collection && layout === "masonry") return keep ? "columns-2" : "@max-[48rem]:columns-1";
  if (collection === "walkthrough") return "divide-y divide-border [&>*]:pb-md";
  if (count < 2) return undefined;
  if (collection === "bento")
    return "grid grid-cols-1 @min-[48rem]:grid-cols-2 @min-[48rem]:[&>:first-child]:row-span-2";
  if (collection === "metrics") return "grid grid-cols-1 @min-[48rem]:grid-cols-3";
  if (
    collection === "gallery" ||
    collection === "packages" ||
    collection === "quotes" ||
    collection === "facts"
  )
    return "grid grid-cols-1 @min-[48rem]:grid-cols-2";
  return undefined;
}

function splitEligible({ collection, layout }: Group, count: number) {
  return (
    !collection && (layout === "grid" || layout === "split" || (layout === "row" && count === 2))
  );
}

export function previewGroupLayout(group: Group, count: number) {
  const pair = splitEligible(group, count);
  const split = pair && count > 1;
  const percent = group.leftPercent ?? (group.layout === "split" ? 33 : 50);
  const layout: ContentGroupLayout =
    pair || group.collection || group.layout === "row" ? "stack" : group.layout;
  const style: CSSProperties = {
    ...splitStyle(percent, groupGaps[group.gap ?? 24]),
    minHeight: group.minHeight,
    textAlign: group.alignment,
  };
  return { className: groupClass(group, split, count), layout, pair, percent, split, style };
}

// An explicit choice stays fixed when the page density changes. A missing
// choice follows the nearest ThemeScopeProvider, including a row-specific density.
export const previewSpacing = {
  none: "0",
  normal: "calc(6 * var(--spacing))",
  roomy: "calc(12 * var(--spacing))",
  tight: "calc(2 * var(--spacing))",
};
