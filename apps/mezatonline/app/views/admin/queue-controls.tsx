"use client";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";

export function QueueFilter({
  legend,
  name,
  onChange,
  options,
  value,
}: {
  legend: string;
  name: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  value: string;
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Label
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring"
            key={option.value}
            unstyled
          >
            <Input
              checked={value === option.value}
              name={name}
              onChange={() => onChange(option.value)}
              type="radio"
              unstyled
              value={option.value}
            />
            {option.label}
          </Label>
        ))}
      </div>
    </fieldset>
  );
}

export function QueueChoice({
  current,
  meta,
  onSelect,
  title,
}: {
  current: boolean;
  meta: string;
  onSelect: () => void;
  title: string;
}) {
  return (
    <Button
      aria-current={current ? "true" : undefined}
      className="grid min-w-0 gap-1 rounded-lg border px-3 py-2 text-left wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=true]:border-primary aria-[current=true]:bg-secondary"
      onClick={onSelect}
      type="button"
      unstyled
    >
      <span className="font-medium">{title}</span>
      <span className="text-xs text-muted-foreground">{meta}</span>
    </Button>
  );
}
