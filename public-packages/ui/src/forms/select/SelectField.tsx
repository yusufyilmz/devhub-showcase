"use client";

import { type ReactNode, useId, useState } from "react";

import { cn } from "../../styles/cn";
import { Label } from "../label";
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
  /** Visible label linked to the trigger. Omit when the parent supplies a label. */
  label?: string;
  labelClassName?: string;
  inline?: boolean;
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

/** Submit a single choice with a form, including an optional empty choice. */
export function SelectField({
  label,
  labelClassName,
  inline,
  id,
  className,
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
  const fieldId = useId();
  const triggerId = id ?? (label ? fieldId : undefined);
  const emptyKey = useId();
  const [local, setLocal] = useState(defaultValue ?? "");
  const selected = value ?? local;
  const empty = emptyLabel !== undefined && selected === "";
  const field = (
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
        <SelectTrigger {...trigger} className={cn(label && "w-full", className)} id={triggerId}>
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
  if (!label) return field;
  return (
    <div className={cn("min-w-0 gap-xs", inline ? "flex items-center" : "grid")}>
      <Label className={labelClassName} htmlFor={triggerId}>
        {label}
      </Label>
      {field}
    </div>
  );
}
