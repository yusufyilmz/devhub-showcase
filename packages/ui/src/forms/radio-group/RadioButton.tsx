"use client";

import type { ReactNode } from "react";
import { useContext, useId } from "react";

import { cn } from "@shared/theme/cn";

import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { RadioGroupContext, RadioGroupItem } from "../radio-group/RadioGroup";
import { radioControlClassName } from "./styles";

export type RadioButtonProps = {
  /** Set a shared name for native radios. Inside RadioGroup, the group owns the name and selection. */
  name?: string;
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

/** A labelled option. RadioGroup manages selection and keyboard focus when present. */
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
  const grouped = useContext(RadioGroupContext);

  return (
    <Label
      className={cn(
        "inline-flex max-w-full items-center gap-s text-sm leading-4.5 text-foreground wrap-anywhere select-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
        className,
      )}
      data-slot="radio-button"
      htmlFor={id}
      unstyled
    >
      {grouped ? (
        <RadioGroupItem
          aria-invalid={grouped["aria-invalid"]}
          className="disabled:opacity-100"
          disabled={disabled}
          id={id}
          onClick={(event) => {
            if (event.currentTarget.getAttribute("aria-checked") !== "true") onToggle?.();
          }}
          value={value}
        />
      ) : (
        <Input
          checked={isChecked}
          className={cn(
            radioControlClassName,
            "appearance-none shadow-xs checked:border-primary checked:bg-primary checked:shadow-[inset_0_0_0_3px_var(--color-background)] forced-colors:appearance-auto",
          )}
          defaultChecked={isChecked === undefined ? defaultChecked : undefined}
          disabled={disabled}
          id={id}
          name={name}
          onChange={onToggle}
          type="radio"
          unstyled
          value={value}
        />
      )}
      {label}
    </Label>
  );
}
