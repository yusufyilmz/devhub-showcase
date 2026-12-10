"use client";

import type { ComponentProps } from "react";
import { useState } from "react";

import { cn } from "cn";

export type ToggleProps = Omit<ComponentProps<"button">, "onChange"> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  className,
  disabled,
  onClick,
  type = "button",
  ...props
}: ToggleProps) {
  const [internal, setInternal] = useState(defaultPressed);
  const isPressed = pressed ?? internal;

  return (
    <button
      aria-pressed={isPressed}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-transparent text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        !disabled && "motion-press",
        className,
      )}
      data-slot="toggle"
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (pressed === undefined) setInternal(!isPressed);
        onPressedChange?.(!isPressed);
      }}
      type={type}
      {...props}
    />
  );
}
