"use client";

import { ChevronDown } from "lucide-react";

import { Label as LibraryLabel } from "../../components/label";
import { NativeSelect as LibraryNativeSelect } from "../../components/native-select";
import { selectFieldStyles } from "../styles";
import type { EmptyStateOptions, SelectFieldOptions } from "../types";

export function SelectField({ label, value, onChange, children }: SelectFieldOptions) {
  return (
    <LibraryLabel className={selectFieldStyles.element1}>
      <span>{label}</span>
      <span className={selectFieldStyles.control}>
        <LibraryNativeSelect
          className={selectFieldStyles.select}
          onChange={(event) => onChange(event.target.value)}
          value={value}
        >
          {children}
        </LibraryNativeSelect>
        <ChevronDown aria-hidden="true" className={selectFieldStyles.icon} />
      </span>
    </LibraryLabel>
  );
}
export function EmptyState({ children }: EmptyStateOptions) {
  return <div className={selectFieldStyles.element2}>{children}</div>;
}
