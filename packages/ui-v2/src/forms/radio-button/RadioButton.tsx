"use client";

import type { ReactNode } from "react";
import { useId } from "react";

import { cn } from "cn";

export type RadioButtonProps = {
  name: string;
  value: string;
  /** Controlled checked state. Pair it with `onToggle`. */
  isChecked?: boolean;
  /** Called when the option is chosen. */
  onToggle?: () => void;
  /** Uncontrolled initial state, used only when `isChecked` is not set. */
  defaultChecked?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  className?: string;
};

/** A native radio button with a visible label. Use it for a short, always-visible choice. */
export function RadioButton({
  name,
  value,
  isChecked,
  onToggle,
  defaultChecked,
  disabled,
  label,
  className,
}: RadioButtonProps) {
  const id = useId();

  return (
    <label
      className={cn(
        "inline-flex max-w-full items-center gap-(--spacing-s) text-sm leading-[18px] text-foreground wrap-anywhere select-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className,
      )}
      data-slot="radio-button"
      htmlFor={id}
    >
      <input
        checked={isChecked}
        className="size-4 shrink-0 appearance-none rounded-full border border-muted-foreground bg-background outline-none cursor-pointer transition-colors motion-duration-fast checked:border-primary checked:bg-primary checked:shadow-[inset_0_0_0_2px_var(--color-background)] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-border forced-colors:appearance-auto"
        defaultChecked={isChecked === undefined ? defaultChecked : undefined}
        disabled={disabled}
        id={id}
        name={name}
        onChange={onToggle}
        type="radio"
        value={value}
      />
      {label}
    </label>
  );
}
