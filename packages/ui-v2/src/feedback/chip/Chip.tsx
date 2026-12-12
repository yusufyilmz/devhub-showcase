import { cn } from "cn";

import { Tag, type TagProps } from "../tag";

export type ChipProps = TagProps & {
  /** Shows the keyboard focus ring, as in the Figma "Focused" state. */
  focused?: boolean;
};

/** Figma Chip: one 25px height and 13px text; only the side padding follows the size. */
const chipPadding = { l: "px-3", m: "px-2", s: "px-1.5" } as const;

/** A selectable filter chip built on Tag. It is selected by default and can be shown focused. */
export function Chip({
  selected = true,
  focused = false,
  className,
  variant,
  size = "m",
  ...props
}: ChipProps) {
  return (
    <Tag
      className={cn(
        "h-[25px] text-[13px] leading-4",
        chipPadding[size ?? "m"],
        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background [&_button:focus-visible]:outline-none",
        focused && "ring-2 ring-ring ring-offset-2 ring-offset-background",
        className,
      )}
      selected={selected}
      size={size}
      variant={variant ?? (selected ? "brand" : "neutral")}
      {...props}
    />
  );
}
