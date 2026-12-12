"use client";

import type { ComponentProps } from "react";
import { useState } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";

export type ToggleProps = Omit<ComponentProps<"button">, "onChange"> & {
  presentation?: "icon" | "label";
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export function Toggle({
  presentation = "icon",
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
    <Button
      aria-pressed={isPressed}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        presentation === "label"
          ? "h-9 px-3 py-2 text-sm font-medium"
          : "size-9 border border-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
      unstyled
      {...props}
    />
  );
}
