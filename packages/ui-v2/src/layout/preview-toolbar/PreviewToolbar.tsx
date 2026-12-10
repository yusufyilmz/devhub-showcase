import { cn } from "cn";

import { Button } from "../../actions/button";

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
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-center justify-between gap-sm rounded-lg border border-border bg-card p-sm shadow-xs",
        className,
      )}
      data-slot="preview-toolbar"
    >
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
      {options.map((option) => {
        const isSelected = option === selected;
        return (
          <Button
            aria-pressed={isSelected}
            className="relative h-auto min-h-7 max-w-full text-center whitespace-normal capitalize wrap-anywhere after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:transition-colors after:duration-[calc(var(--transition-fast)*var(--motion-scale,1))] aria-pressed:after:bg-primary"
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
