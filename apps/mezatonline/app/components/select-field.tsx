"use client";

import { type ReactNode, useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@shared/ui/select";
import { cn } from "cn";

// Radix reserves "" for the placeholder. Catalog filters submit "" for All.
const allOption = "__all__";

type SelectFieldProps = {
  children: ReactNode;
  id: string;
  name: string;
  className?: string;
  defaultValue?: string;
  disabled?: boolean;
  emptyLabel?: string;
  form?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  value?: string;
  "aria-describedby"?: string;
};

export function SelectField({
  children,
  className,
  defaultValue = "",
  disabled,
  emptyLabel,
  form,
  name,
  onValueChange,
  placeholder,
  required,
  value,
  ...triggerProps
}: SelectFieldProps) {
  const [draft, setDraft] = useState(defaultValue);
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const current = value ?? draft;

  return (
    <Select
      disabled={disabled}
      form={form}
      name={name}
      onValueChange={(selected) => {
        const next = selected === allOption ? "" : selected;
        if (value === undefined) setDraft(next);
        onValueChange?.(next);
      }}
      required={required}
      value={current}
    >
      <SelectTrigger
        {...triggerProps}
        className={cn("w-full gap-2 border-input px-3", className)}
        form={form}
        ref={setTrigger}
        value={current}
      >
        <SelectValue placeholder={emptyLabel ?? placeholder} />
      </SelectTrigger>
      <SelectContent className="max-w-[calc(100vw-2rem)]" container={trigger?.closest("dialog")}>
        {emptyLabel && <SelectOption value={allOption}>{emptyLabel}</SelectOption>}
        {children}
      </SelectContent>
    </Select>
  );
}

export function SelectOption({ children, value }: { children: ReactNode; value: string }) {
  return (
    <SelectItem className="pl-3 pr-9 [&>span:first-child]:right-3" data-value={value} value={value}>
      {children}
    </SelectItem>
  );
}

export function SelectOptionGroup({ children, label }: { children: ReactNode; label: string }) {
  return (
    <SelectGroup>
      <SelectLabel className="px-3">{label}</SelectLabel>
      {children}
    </SelectGroup>
  );
}
