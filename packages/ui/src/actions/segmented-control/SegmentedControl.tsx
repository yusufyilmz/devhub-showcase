"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { cn } from "cn";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { SegmentedToggleGroup } from "./SegmentedToggleGroup";

export type SegmentedControlOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

type SegmentedSelectionProps = {
  options: SegmentedControlOption[];
  /** The selected value when the control is uncontrolled. */
  defaultValue?: string;
  /** The selected value when the control is controlled. */
  value?: string;
  /** Called only when the selected option changes. The current selection cannot be cleared. */
  onValueChange?: (value: string) => void;
  /** Names the group for assistive technology, for example "Show drafts". */
  "aria-label": string;
  "data-slot"?: string;
  disabled?: boolean;
  className?: string;
};

export type SegmentedControlProps = SegmentedSelectionProps &
  ({ presentation?: "segmented"; name?: string } | { presentation: "toggle-group"; name?: never });

/** A single selection. With toggle-group presentation, arrows only move focus. */
export function SegmentedControl({
  presentation = "segmented",
  "data-slot": slot = "segmented-control",
  options,
  defaultValue,
  value,
  onValueChange,
  ...props
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const selected = value ?? internal;

  const select = (next: string) => {
    if (props.disabled || next === selected) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  if (presentation === "toggle-group") {
    return (
      <SegmentedToggleGroup
        data-slot={slot}
        options={options}
        select={select}
        selected={selected}
        {...props}
      />
    );
  }

  return (
    <SegmentedRadioGroup
      data-slot={slot}
      options={options}
      select={select}
      value={selected ?? ""}
      {...props}
    />
  );
}

type Box = { left: number; width: number };

/**
 * A row of mutually exclusive choices, such as a filter. One segment is always selected and a
 * raised indicator slides under it. Arrow keys move the selection; Tab leaves the group.
 * The indicator slides with a CSS transition that the motion preference can switch off.
 */
function SegmentedRadioGroup({
  options,
  value: current,
  select,
  "aria-label": ariaLabel,
  "data-slot": slot,
  name,
  disabled,
  className,
}: Pick<
  SegmentedSelectionProps,
  "options" | "aria-label" | "data-slot" | "disabled" | "className"
> & {
  value: string;
  select: (next: string) => void;
  name?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const items = useRef(new Map<string, HTMLButtonElement>());
  const [box, setBox] = useState<Box | null>(null);

  // Measure the selected segment so the indicator can sit under it. Runs before paint.
  useLayoutEffect(() => {
    const measure = () => {
      const node = items.current.get(current);
      setBox((previous) => {
        if (!node) return null;
        const left = node.offsetLeft;
        const width = node.offsetWidth;
        return previous && previous.left === left && previous.width === width
          ? previous
          : { left, width };
      });
    };
    measure();
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [current]);

  return (
    <RadioGroupPrimitive.Root
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex items-stretch gap-0.5 rounded-lg bg-muted p-0.75",
        className,
      )}
      data-slot={slot}
      disabled={disabled}
      name={name}
      onValueChange={select}
      orientation="horizontal"
      ref={rootRef}
      value={current}
    >
      {box ? (
        <span
          aria-hidden
          className="absolute inset-y-0.75 rounded-md bg-card shadow-sm transition-[left,width] ease-(--ease-in-out) [transition-duration:calc(var(--transition-fast)*var(--motion-scale,1))]"
          data-slot="segmented-indicator"
          style={{ left: box.left, width: box.width }}
        />
      ) : null}
      {options.map((option) => (
        <RadioGroupPrimitive.Item
          className="relative z-10 inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-3 font-medium text-muted-foreground text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-ring data-[state=checked]:text-foreground disabled:pointer-events-none disabled:opacity-50"
          data-slot="segmented-item"
          disabled={option.disabled}
          key={option.value}
          ref={(node) => {
            if (node) items.current.set(option.value, node);
            else items.current.delete(option.value);
          }}
          value={option.value}
        >
          {option.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
