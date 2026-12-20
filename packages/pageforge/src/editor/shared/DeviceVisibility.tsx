import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeDevice } from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { Switch } from "@mydevstudio/ui/switch";

type Visibility = Partial<Record<PageForgeDevice, boolean>>;

export function DeviceVisibility({
  name,
  value,
  write,
}: {
  name: string;
  value?: Visibility;
  write: (next?: Visibility) => void;
}) {
  const { previewToolbar, deviceVisibility: text } = useMessages().studio;
  const labels = { ...previewToolbar, tablet: text.tablet };
  return (
    <fieldset className="grid gap-xs">
      <legend className="mb-xs text-sm font-medium">{text.legend}</legend>
      {(["desktop", "tablet", "phone"] as const).map((device) => (
        <Label className="flex items-center justify-between" key={device}>
          {labels[device]}
          <Switch
            aria-label={`${name} · ${labels[device]}`}
            checked={value?.[device] !== false}
            onCheckedChange={(visible) => {
              const next = { ...value };
              if (visible) delete next[device];
              else next[device] = false;
              write(Object.keys(next).length ? next : undefined);
            }}
          />
        </Label>
      ))}
      {value && (
        <>
          <p className="text-xs text-muted-foreground">{text.note}</p>
          <Button
            aria-label={`${text.all} · ${name}`}
            onClick={() => write()}
            size="sm"
            variant="outline"
          >
            {text.all}
          </Button>
        </>
      )}
    </fieldset>
  );
}
