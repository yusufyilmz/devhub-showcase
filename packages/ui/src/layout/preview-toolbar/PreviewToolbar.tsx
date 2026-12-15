import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Toolbar } from "../../actions/toolbar";

export const previewDevices = ["desktop", "phone"] as const;
export const previewAppearances = ["light", "dark"] as const;
export type PreviewDevice = (typeof previewDevices)[number];
export type PreviewAppearance = (typeof previewAppearances)[number];

export type PreviewToolbarProps = {
  appearance: PreviewAppearance;
  className?: string;
  device: PreviewDevice;
  /** Visible labels, for translation. Defaults to English. */
  labels?: Partial<Record<PreviewDevice | PreviewAppearance, string>>;
  onAppearanceChange: (appearance: PreviewAppearance) => void;
  onDeviceChange: (device: PreviewDevice) => void;
};

const defaultLabels: Record<PreviewDevice | PreviewAppearance, string> = {
  dark: "Dark",
  desktop: "Desktop",
  light: "Light",
  phone: "Phone",
};

/** Chooses the device width and the website appearance for the editor preview. */
export function PreviewToolbar({
  appearance,
  className,
  device,
  labels,
  onAppearanceChange,
  onDeviceChange,
}: PreviewToolbarProps) {
  return (
    <Toolbar className={cn("justify-between p-s", className)} data-slot="preview-toolbar">
      <PreviewChoices
        label="Preview device"
        labels={labels}
        onChange={onDeviceChange}
        options={previewDevices}
        selected={device}
      />
      <PreviewChoices
        label="Website appearance"
        labels={labels}
        onChange={onAppearanceChange}
        options={previewAppearances}
        selected={appearance}
      />
    </Toolbar>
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
    <fieldset className="m-0 flex min-w-0 flex-wrap items-center gap-xs border-0 p-0">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => {
        const isSelected = option === selected;
        return (
          <Button
            aria-pressed={isSelected}
            className="relative h-auto min-h-7 max-w-full text-center whitespace-normal capitalize wrap-anywhere after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:transition-colors after:motion-duration-fast aria-pressed:border-border aria-pressed:bg-primary/8 aria-pressed:after:bg-primary"
            key={option}
            onClick={() => onChange(option)}
            size="sm"
            variant={isSelected ? "outline" : "ghost"}
          >
            {labels?.[option] ?? defaultLabels[option]}
          </Button>
        );
      })}
    </fieldset>
  );
}
