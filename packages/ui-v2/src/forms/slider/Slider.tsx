"use client";

import * as React from "react";

import { cn } from "cn";
import { Slider as SliderPrimitive } from "radix-ui";

export type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Names each thumb. A single thumb uses the label as is; a range adds its position. */
  "aria-label"?: string;
};

export function Slider({
  "aria-label": ariaLabel,
  className,
  defaultValue,
  max = 100,
  min = 0,
  orientation = "horizontal",
  value,
  ...props
}: SliderProps) {
  const thumbCount = React.useMemo(() => {
    if (Array.isArray(value)) return value.length;
    if (Array.isArray(defaultValue)) return defaultValue.length;
    return 1;
  }, [value, defaultValue]);

  return (
    <SliderPrimitive.Root
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      max={max}
      min={min}
      orientation={orientation}
      value={value}
      {...props}
    >
      <SliderPrimitive.Track
        className="relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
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
          className="block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm transition-[color,box-shadow] duration-150 hover:ring-2 hover:ring-ring/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50"
          data-slot="slider-thumb"
          // Thumbs are positional and never reorder.
          key={`thumb-${index.toString()}`}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
