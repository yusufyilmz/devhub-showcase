"use client";

import { type ReactNode, useId, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  type SelectTriggerProps,
  SelectValue,
} from "./Select";

export type SelectFieldProps = Pick<
  SelectTriggerProps,
  "id" | "aria-label" | "aria-describedby" | "aria-invalid" | "className" | "disabled" | "size"
> & {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  /** A selectable empty choice. Radix reserves the empty string for placeholders. */
  emptyLabel?: string;
  children: ReactNode;
};

export function SelectField({
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  placeholder,
  emptyLabel,
  children,
  disabled,
  ...trigger
}: SelectFieldProps) {
  const emptyKey = useId();
  const [local, setLocal] = useState(defaultValue ?? "");
  const selected = value ?? local;
  const empty = emptyLabel !== undefined && selected === "";
  return (
    <>
      <Select
        disabled={disabled}
        name={emptyLabel === undefined ? name : undefined}
        onValueChange={(next) => {
          const result = next === emptyKey ? "" : next;
          setLocal(result);
          onValueChange?.(result);
        }}
        required={required}
        value={empty ? emptyKey : selected}
      >
        <SelectTrigger {...trigger}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {emptyLabel !== undefined && <SelectItem value={emptyKey}>{emptyLabel}</SelectItem>}
          {children}
        </SelectContent>
      </Select>
      {emptyLabel !== undefined && name && (
        <input disabled={disabled} name={name} type="hidden" value={selected} />
      )}
    </>
  );
}
