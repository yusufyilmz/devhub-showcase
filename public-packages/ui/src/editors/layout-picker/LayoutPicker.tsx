"use client";

import { type ReactNode, type Ref, useId } from "react";

import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { type ChoiceTile, ChoiceTiles } from "../ChoiceTiles";

export type EditorLayoutOption = ChoiceTile;

export type LayoutPickerProps = {
  title: string;
  options: readonly EditorLayoutOption[];
  value: string;
  onValueChange?: (id: string) => void;
  viewport?: "wide" | "compact";
  relocationNotice?: string;
  confirmationActions?: ReactNode;
  className?: string;
  ref?: Ref<HTMLFieldSetElement>;
};

/** Choose a layout and review any moves it will make. */
export function LayoutPicker({
  title,
  options,
  value,
  onValueChange,
  viewport = "wide",
  relocationNotice,
  confirmationActions,
  className,
  ref,
}: LayoutPickerProps) {
  const id = useId();
  return (
    <fieldset
      className={cn(
        "@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground shadow-sm",
        className,
      )}
      data-slot="layout-picker"
      data-viewport={viewport}
      ref={ref}
    >
      <legend className="float-left w-full text-lg font-semibold" id={`${id}-title`}>
        {title}
      </legend>
      <ChoiceTiles
        className={cn("grid-cols-2", viewport === "wide" && "@min-[36rem]:grid-cols-4")}
        labelledBy={`${id}-title`}
        onValueChange={onValueChange}
        options={options}
        value={value}
      />
      {(relocationNotice || confirmationActions) && (
        <div className="grid gap-sm rounded-lg border border-border bg-background p-md">
          {relocationNotice && (
            <Typography as="p" className="text-sm" role="status" variant="inherit">
              {relocationNotice}
            </Typography>
          )}
          {confirmationActions && (
            <div className="flex flex-wrap gap-xs">{confirmationActions}</div>
          )}
        </div>
      )}
    </fieldset>
  );
}
