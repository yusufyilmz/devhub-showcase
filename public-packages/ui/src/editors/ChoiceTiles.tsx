import { type ReactNode, useId } from "react";

import { Check } from "lucide-react";

import { Input } from "../forms/input";
import { Label } from "../forms/label";
import { cn } from "../styles/cn";

export type ChoiceTile = {
  id: string;
  label: string;
  description?: string;
  preview?: ReactNode;
  disabled?: boolean;
};

/** The round check shown on the selected tile, as on the Figma pickers. */
function CheckBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "hidden size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground group-has-[:checked]/tile:grid",
        className,
      )}
    >
      <Check className="size-3" strokeWidth={3} />
    </span>
  );
}

/** Select one option from a group of labelled previews. */
export function ChoiceTiles({
  options,
  value,
  labelledBy,
  describedBy,
  onValueChange,
  orientation = "stacked",
  className,
}: {
  options: readonly ChoiceTile[];
  value?: string;
  labelledBy: string;
  describedBy?: string;
  onValueChange?: (id: string) => void;
  /** Stacked puts the preview above the label; row puts a small preview beside it. */
  orientation?: "stacked" | "row";
  className?: string;
}) {
  const name = useId();
  const row = orientation === "row";
  return (
    <div
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      className={cn("grid gap-s", className)}
      role="radiogroup"
    >
      {options.map((option) => (
        <Label
          className={cn(
            "group/tile relative grid min-w-0 rounded-lg border border-border bg-card p-s transition-colors hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring has-[:not(:disabled)]:cursor-pointer has-[:disabled]:opacity-60",
            row ? "grid-cols-[auto_minmax(0,1fr)] items-center gap-s" : "content-start gap-xs",
          )}
          data-slot="choice-tile"
          key={option.id}
          unstyled
        >
          <Input
            aria-describedby={option.description ? `${name}-${option.id}-description` : undefined}
            aria-labelledby={`${name}-${option.id}-label`}
            checked={value === option.id}
            className="sr-only"
            disabled={!onValueChange || option.disabled}
            name={name}
            onChange={() => onValueChange?.(option.id)}
            type="radio"
            unstyled
            value={option.id}
          />
          {option.preview && (
            <span aria-hidden="true" className="min-w-0">
              {option.preview}
            </span>
          )}
          <span className="grid min-w-0 gap-0.5">
            <span className="flex min-w-0 items-center justify-between gap-xs">
              <span
                className="text-sm font-semibold wrap-anywhere"
                id={`${name}-${option.id}-label`}
              >
                {option.label}
              </span>
              {!row && <CheckBadge />}
            </span>
            {option.description && (
              <span
                className="text-xs text-muted-foreground wrap-anywhere"
                id={`${name}-${option.id}-description`}
              >
                {option.description}
              </span>
            )}
          </span>
          {row && <CheckBadge className="absolute -top-2 -right-2 ring-2 ring-card" />}
        </Label>
      ))}
    </div>
  );
}
