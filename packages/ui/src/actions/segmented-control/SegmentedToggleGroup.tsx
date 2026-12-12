import { type KeyboardEvent, useRef } from "react";

import { cn } from "cn";

import { Toggle } from "../toggle";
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
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const count = options.length;
    for (let offset = 1; offset <= count; offset++) {
      const next = (index + step * offset + count * count) % count;
      if (!disabled && !options[next]?.disabled) {
        buttons.current[next]?.focus();
        return;
      }
    }
  };

  const selectedIndex = options.findIndex(
    (option) => option.value === selected && !option.disabled,
  );
  const tabIndex =
    selectedIndex < 0 ? options.findIndex((option) => !option.disabled) : selectedIndex;

  return (
    <fieldset
      aria-label={ariaLabel}
      className={cn(
        "m-0 inline-flex min-w-0 max-w-full flex-wrap items-stretch gap-1 rounded-lg border border-border bg-card p-1",
        className,
      )}
      data-slot={slot}
    >
      {options.map((option, index) => {
        const isSelected = option.value === selected;
        return (
          <Toggle
            className="relative flex-1 shrink border border-transparent py-0 aria-pressed:border-primary"
            data-selected={isSelected || undefined}
            data-slot="segmented-item"
            disabled={disabled || option.disabled}
            key={option.value}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onPressedChange={() => select(option.value)}
            presentation="label"
            pressed={isSelected}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            tabIndex={index === tabIndex ? 0 : -1}
            type="button"
          >
            {option.label}
          </Toggle>
        );
      })}
    </fieldset>
  );
}
