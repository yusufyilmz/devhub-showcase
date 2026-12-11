import { cn } from "cn";

import { Tag, type TagProps } from "../tag";

export type ChipProps = TagProps & {
  /** Shows the keyboard focus ring, as in the Figma "Focused" state. */
  focused?: boolean;
};

/** A selectable filter chip built on Tag. It is selected by default and can be shown focused. */
export function Chip({
  selected = true,
  focused = false,
  className,
  variant,
  ...props
}: ChipProps) {
  return (
    <Tag
      className={cn(
        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background [&_button:focus-visible]:outline-none",
        focused && "ring-2 ring-ring ring-offset-2 ring-offset-background",
        className,
      )}
      selected={selected}
      size="m"
      variant={variant ?? (selected ? "brand" : "neutral")}
      {...props}
    />
  );
}
