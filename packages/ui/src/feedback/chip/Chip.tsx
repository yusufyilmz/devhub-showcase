import { Tag, type TagProps } from "../tag";

export type ChipProps = Omit<TagProps, "presentation">;

/** Compatibility entry point for the selectable Tag presentation. */
export function Chip({ selected = true, variant, ...props }: ChipProps) {
  return (
    <Tag
      {...props}
      presentation="chip"
      selected={selected}
      variant={variant ?? (selected ? "brand" : "neutral")}
    />
  );
}
