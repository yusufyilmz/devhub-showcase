"use client";

import { cn } from "cn";

import { Button } from "../../actions/button";

export type PreviewDevice = "desktop" | "phone";
export type PreviewAppearance = "light" | "dark";
export type PreviewToolbarProps = {
  appearance: PreviewAppearance;
  className?: string;
  device: PreviewDevice;
  labels?: Partial<Record<PreviewDevice | PreviewAppearance, string>>;
  onAppearanceChange: (appearance: PreviewAppearance) => void;
  onDeviceChange: (device: PreviewDevice) => void;
};

const defaultLabels = { dark: "Dark", desktop: "Desktop", light: "Light", phone: "Phone" };
const devices = ["desktop", "phone"] as const;
const appearances = ["light", "dark"] as const;

export function PreviewToolbar({
  appearance,
  className,
  device,
  labels,
  onAppearanceChange,
  onDeviceChange,
}: PreviewToolbarProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-center justify-between gap-sm rounded-lg border border-border bg-card p-sm",
        className,
      )}
      data-slot="preview-toolbar"
    >
      <PreviewChoices
        label="Preview device"
        labels={labels}
        onChange={onDeviceChange}
        options={devices}
        selected={device}
      />
      <PreviewChoices
        label="Website appearance"
        labels={labels}
        onChange={onAppearanceChange}
        options={appearances}
        selected={appearance}
      />
    </div>
  );
}

function PreviewChoices<T extends PreviewDevice | PreviewAppearance>({
  label,
  labels,
  onChange,
  options,
  selected,
}: {
  label: string;
  labels?: Partial<Record<T, string>>;
  onChange: (value: T) => void;
  options: readonly T[];
  selected: T;
}) {
  return (
    <fieldset className="m-0 flex min-w-0 flex-wrap items-center gap-1 border-0 p-0">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <Button
          aria-pressed={option === selected}
          className="h-auto min-h-8 max-w-full whitespace-normal text-center capitalize wrap-anywhere aria-pressed:border-b-2 aria-pressed:border-b-primary"
          key={option}
          onClick={() => onChange(option)}
          size="sm"
          type="button"
          variant={option === selected ? "outline" : "ghost"}
        >
          {labels?.[option] ?? defaultLabels[option]}
        </Button>
      ))}
    </fieldset>
  );
}
