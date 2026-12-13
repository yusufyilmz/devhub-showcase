/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */
"use client";

import { useId } from "react";

import { Label as LibraryLabel } from "../label/label";
import { radioButtonClassName, radioButtonStyles } from "./styles";
import type { RadioButtonOptions } from "./types";

export function RadioButton({
  name,
  value,
  isChecked,
  onToggle,
  defaultChecked,
  disabled,
  label,
}: RadioButtonOptions) {
  const id = useId();
  return (
    <LibraryLabel className={radioButtonClassName(disabled ? "opacity-50" : "")} htmlFor={id}>
      <input
        checked={isChecked}
        className={radioButtonStyles.element1}
        defaultChecked={isChecked === undefined ? defaultChecked : undefined}
        disabled={disabled}
        id={id}
        name={name}
        onChange={onToggle}
        type="radio"
        value={value}
      />
      {label}
    </LibraryLabel>
  );
}
