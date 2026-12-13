"use client";

import { useId } from "react";

import { cn } from "cn";
import { CircleAlert, Info } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";
import { Label } from "../../forms/label/label";

type BlockedImport = "empty" | "invalid" | "unselected";
const defaults = {
  empty: { description: "The file has no items that can be imported.", title: "Nothing to import" },
  invalid: {
    description: "Check the file and try again with a supported import.",
    title: "Invalid import",
  },
  unselected: {
    description: "Select an item before applying the import.",
    title: "Nothing selected",
  },
};

export type ImportReviewProps = {
  className?: string;
  description?: string;
  onCancel: () => void;
  onSelectItem?: (id: string) => void;
  options?: readonly { id: string; label: string }[];
  state: BlockedImport;
  title?: string;
};

export function ImportReview({
  className,
  description,
  onCancel,
  onSelectItem,
  options = [],
  state,
  title,
}: ImportReviewProps) {
  const titleId = useId();
  const Icon = state === "invalid" ? CircleAlert : Info;
  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "grid w-full max-w-[488px] gap-md rounded-xl border border-border bg-card p-md",
        className,
      )}
      data-slot="import-review"
    >
      <div className="flex items-start gap-sm">
        <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
        <div>
          <h2 className="font-semibold" id={titleId}>
            {title ?? defaults[state].title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {description ?? defaults[state].description}
          </p>
        </div>
      </div>
      {state === "unselected" && options.length ? (
        <ul className="grid gap-xs">
          {options.map((option) => (
            <li key={option.id}>
              <Label className="gap-sm font-normal leading-normal select-text">
                <Checkbox
                  checked={false}
                  disabled={!onSelectItem}
                  onCheckedChange={() => onSelectItem?.(option.id)}
                />
                {option.label}
              </Label>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap justify-end gap-sm">
        <Button onClick={onCancel} type="button" variant="outline">
          Cancel
        </Button>
        <Button disabled type="button">
          Apply
        </Button>
      </div>
    </section>
  );
}
