import { cn } from "cn";

import { Switch } from "../../forms/switch";

export type DraftItemOption = {
  id: string;
  label: string;
  detail?: string;
  included: boolean;
  required?: boolean;
  showSwitch?: boolean;
};

export type DraftItemPickerProps = {
  items: readonly DraftItemOption[];
  label: string;
  onIncludedChange?: (id: string, included: boolean) => void;
  className?: string;
};

export function DraftItemPicker({
  items,
  label,
  onIncludedChange,
  className,
}: DraftItemPickerProps) {
  return (
    <fieldset
      className={cn(
        "grid min-w-0 gap-s rounded-xl border border-border bg-card p-md text-card-foreground shadow-sm",
        className,
      )}
      data-slot="draft-item-picker"
    >
      <legend className="px-xs font-semibold">{label}</legend>
      <ul className="grid gap-s">
        {items.map((item) => (
          <li
            className="flex items-center justify-between gap-sm rounded-lg bg-muted p-sm"
            key={item.id}
          >
            <div className="min-w-0 wrap-anywhere">
              <p className="text-sm font-medium">{item.label}</p>
              {item.detail && <p className="text-xs text-muted-foreground">{item.detail}</p>}
            </div>
            {item.showSwitch !== false && (
              <Switch
                aria-label={`Include ${item.label}`}
                checked={item.required || item.included}
                disabled={item.required || !onIncludedChange}
                onCheckedChange={(included) => onIncludedChange?.(item.id, included)}
              />
            )}
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
