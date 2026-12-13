import { ToggleGroup, ToggleGroupItem } from "../toggle-group";
import type { SegmentedControlOption } from "./SegmentedControl";

export function SegmentedToggleGroup({
  "aria-label": ariaLabel,
  options,
  selected,
  select,
  "data-slot": slot,
  disabled = false,
  className,
}: {
  "aria-label": string;
  "data-slot": string;
  options: SegmentedControlOption[];
  selected?: string;
  select: (next: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  // Multiple mode keeps pressed-button semantics. Only the newest choice stays selected.
  return (
    <ToggleGroup
      aria-label={ariaLabel}
      className={className}
      data-slot={slot}
      disabled={disabled}
      onValueChange={(values) => {
        const next = values.at(-1);
        if (next !== undefined) select(next);
      }}
      orientation="horizontal"
      role="group"
      type="multiple"
      value={selected === undefined ? [] : [selected]}
    >
      {options.map((option) => (
        <ToggleGroupItem
          data-selected={option.value === selected || undefined}
          data-slot="segmented-item"
          disabled={option.disabled}
          key={option.value}
          value={option.value}
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
