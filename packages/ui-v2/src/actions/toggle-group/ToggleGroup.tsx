"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useRef, useState } from "react";

import { cn } from "cn";

export type ToggleGroupOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type ToggleGroupProps = {
  "aria-label": string;
  options: ToggleGroupOption[];
  value?: string;
  defaultValue?: string;
  /** Called only with a different option. A single selection is never cleared. */
  onValueChange?: (value: string) => void;
  /** Disables every option. The selected option stays visible. */
  disabled?: boolean;
  className?: string;
};

export function ToggleGroup({
  "aria-label": ariaLabel,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  className,
}: ToggleGroupProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const selected = value ?? internal;
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (next: string) => {
    if (disabled || next === selected) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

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

  return (
    <fieldset
      aria-label={ariaLabel}
      className={cn(
        "m-0 inline-flex min-w-0 max-w-full flex-wrap items-stretch gap-1 rounded-lg border border-border bg-card p-1",
        className,
      )}
      data-slot="toggle-group"
    >
      {options.map((option, index) => {
        const isSelected = option.value === selected;
        return (
          <button
            aria-pressed={isSelected}
            className={cn(
              "relative inline-flex h-9 flex-1 items-center justify-center rounded-md border border-transparent px-3 text-sm font-medium text-foreground outline-none cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring hover:bg-muted aria-pressed:border-primary aria-pressed:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              !option.disabled && "motion-press",
            )}
            data-selected={isSelected || undefined}
            disabled={disabled || option.disabled}
            key={option.value}
            onClick={() => select(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            tabIndex={isSelected || (!selected && index === 0) ? 0 : -1}
            type="button"
          >
            {option.label}
            {isSelected && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-opacity duration-300 [transition-duration:calc(300ms*var(--motion-scale,1))]"
                data-slot="selection-bar"
              />
            )}
          </button>
        );
      })}
    </fieldset>
  );
}
