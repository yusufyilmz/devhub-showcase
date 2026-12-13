"use client";

import { cn } from "cn";

import { Switch } from "../../actions/switch";

export type DraftPageOption = {
  detail: string;
  id: string;
  included: boolean;
  name: string;
  required?: boolean;
  showSwitch?: boolean;
};

export type DraftPagePickerProps = {
  className?: string;
  label?: string;
  onIncludedChange: (pageId: string, included: boolean) => void;
  pages: readonly DraftPageOption[];
};

export function DraftPagePicker({
  className,
  label = "Draft pages",
  onIncludedChange,
  pages,
}: DraftPagePickerProps) {
  return (
    <fieldset
      className={cn("grid w-full max-w-[400px] min-w-0 gap-xs", className)}
      data-slot="draft-page-picker"
    >
      <legend className="mb-xs font-semibold">{label}</legend>
      <ul className="grid gap-xs">
        {pages.map((page) => (
          <li
            className="flex min-w-0 items-center justify-between gap-sm rounded-lg border border-border bg-card p-sm"
            key={page.id}
          >
            <div className="min-w-0 wrap-anywhere">
              <p className="font-medium text-sm">{page.name}</p>
              <p className="text-muted-foreground text-xs">{page.detail}</p>
            </div>
            {page.showSwitch === false ? null : (
              <Switch
                aria-label={`Include ${page.name}`}
                checked={page.required || page.included}
                disabled={page.required}
                onCheckedChange={(included) => onIncludedChange(page.id, included)}
              />
            )}
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
