import { Button } from "../../actions/button";
import { Toolbar } from "../../actions/toolbar";
import { cn } from "../../styles/cn";

export const previewDevices = ["desktop", "phone"] as const;
export const previewAppearances = ["light", "dark"] as const;
const zoomLevels = ["fit", "75", "100"] as const;
export type PreviewZoom = (typeof zoomLevels)[number];
export type PreviewDevice = (typeof previewDevices)[number];
export type PreviewAppearance = (typeof previewAppearances)[number];

type Choice = PreviewDevice | PreviewAppearance | PreviewZoom;
type Label = Choice | "device" | "appearance" | "zoom";
export type PreviewToolbarProps = {
  appearance: PreviewAppearance;
  className?: string;
  device: PreviewDevice;
  /** Visible labels, for translation. Defaults to English. */
  labels?: Partial<Record<Label, string>>;
  /** Omit both zoom props for a host without a scalable canvas. */
  zoom?: PreviewZoom;
  onZoomChange?: (zoom: PreviewZoom) => void;
  onAppearanceChange: (appearance: PreviewAppearance) => void;
  onDeviceChange: (device: PreviewDevice) => void;
};

const defaultLabels: Record<Choice, string> = {
  "75": "75%",
  "100": "100%",
  dark: "Dark",
  desktop: "Desktop",
  fit: "Fit",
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
  zoom,
  onZoomChange,
}: PreviewToolbarProps) {
  return (
    <Toolbar className={cn("justify-between p-s", className)} data-slot="preview-toolbar">
      <PreviewChoices
        label={labels?.device ?? "Preview device"}
        labels={labels}
        onChange={onDeviceChange}
        options={previewDevices}
        selected={device}
      />
      {zoom && onZoomChange && (
        <PreviewChoices
          label={labels?.zoom ?? "Canvas zoom"}
          labels={labels}
          onChange={onZoomChange}
          options={zoomLevels}
          selected={zoom}
        />
      )}
      <PreviewChoices
        label={labels?.appearance ?? "Website appearance"}
        labels={labels}
        onChange={onAppearanceChange}
        options={previewAppearances}
        selected={appearance}
      />
    </Toolbar>
  );
}

function PreviewChoices<T extends Choice>({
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
