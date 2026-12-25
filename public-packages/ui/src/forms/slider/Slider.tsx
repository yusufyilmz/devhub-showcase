"use client";

import * as React from "react";

import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";

const positionKeys = new Set([
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
]);

export type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Names each thumb. A single thumb uses the label as is; a range adds its position. */
  "aria-label"?: string;
};

/** Pick a value or range along a track, horizontally or vertically. */
export function Slider({
  "aria-label": ariaLabel,
  className,
  defaultValue,
  disabled,
  max = 100,
  min = 0,
  onKeyDownCapture,
  onPointerDownCapture,
  orientation = "horizontal",
  value,
  ...props
}: SliderProps) {
  const [keyboardMotion, setKeyboardMotion] = React.useState(false);
  const thumbCount = React.useMemo(() => {
    if (Array.isArray(value)) return value.length;
    if (Array.isArray(defaultValue)) return defaultValue.length;
    return 1;
  }, [value, defaultValue]);

  return (
    <SliderPrimitive.Root
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        // Radix owns the inline position of the range and of each thumb's wrapper.
        "data-[keyboard-motion=true]:[&>:has(>[data-slot=slider-thumb])]:transition-[inset] data-[keyboard-motion=true]:[&>:has(>[data-slot=slider-thumb])]:motion-duration-fast data-[keyboard-motion=true]:[&_[data-slot=slider-range]]:transition-[inset] data-[keyboard-motion=true]:[&_[data-slot=slider-range]]:motion-duration-fast",
        className,
      )}
      data-keyboard-motion={(!disabled && keyboardMotion) || undefined}
      data-slot="slider"
      defaultValue={defaultValue}
      disabled={disabled}
      max={max}
      min={min}
      onKeyDownCapture={(event) => {
        onKeyDownCapture?.(event);
        if (!disabled && !event.defaultPrevented && positionKeys.has(event.key)) {
          setKeyboardMotion(true);
        }
      }}
      onPointerDownCapture={(event) => {
        setKeyboardMotion(false);
        onPointerDownCapture?.(event);
      }}
      orientation={orientation}
      value={value}
      {...props}
    >
      <SliderPrimitive.Track
        className="relative grow overflow-hidden rounded-full border border-muted-foreground bg-muted data-[disabled]:border-transparent data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
        data-slot="slider-track"
      >
        <SliderPrimitive.Range
          className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          data-slot="slider-range"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }, (_, index) => (
        <SliderPrimitive.Thumb
          aria-label={
            ariaLabel === undefined
              ? undefined
              : thumbCount === 1
                ? ariaLabel
                : `${ariaLabel} ${index + 1}`
          }
          className="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm transition-[color,box-shadow] motion-duration-fast hover:ring-2 hover:ring-ring/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"
          data-slot="slider-thumb"
          // Thumbs are positional and never reorder.
          key={`thumb-${index.toString()}`}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
