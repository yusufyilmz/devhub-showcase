"use client";

import { type ReactNode, useId } from "react";

import { FileText } from "lucide-react";

import { Checkbox } from "../../forms/checkbox";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";
import { cn } from "../../styles/cn";

export type SourcePickerOption<Id extends string = string> = {
  id: Id;
  label: string;
  icon?: ReactNode;
};

export type SourcePickerItem = {
  id: string;
  title: string;
  thumbnail?: ReactNode;
};

export type SourcePickerProps<Id extends string = string> = {
  options: readonly SourcePickerOption<Id>[];
  source?: Id;
  items?: readonly SourcePickerItem[];
  /** Omit to keep using all current and future items. An empty array selects none. */
  itemIds?: readonly string[];
  onSourceChange: (source: Id | undefined) => void;
  onItemIdsChange: (ids: string[] | undefined) => void;
  title?: string;
  showHeading?: boolean;
  emptyMessage?: string;
  note?: string;
  className?: string;
};

const sourceChoice =
  "relative flex min-h-12.5 min-w-0 cursor-pointer items-center justify-center gap-xs rounded-lg border border-border bg-background px-s py-xs text-center text-sm font-medium text-muted-foreground wrap-anywhere transition-colors motion-duration-fast hover:border-primary/50 has-[:checked]:border-[1.5px] has-[:checked]:border-primary has-[:checked]:bg-muted has-[:checked]:text-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring";

/** Choose original content or reuse all or selected items from a saved source. */
export function SourcePicker<Id extends string>({
  className,
  emptyMessage = "No saved items yet. Add an item or write your own content.",
  itemIds,
  items = [],
  note,
  onItemIdsChange,
  onSourceChange,
  options,
  showHeading = false,
  source,
  title = "Content source",
}: SourcePickerProps<Id>) {
  const name = useId();
  if (!options.length) return null;

  const choices = [{ icon: <FileText />, id: undefined, label: "Own content" }, ...options];

  return (
    <fieldset
      className={cn("grid min-w-0 gap-2.5 rounded-xl border border-border bg-card p-md", className)}
      data-slot="source-picker"
    >
      <legend className={showHeading ? "float-left mb-s text-sm font-semibold" : "sr-only"}>
        {title}
      </legend>
      <div className="grid grid-cols-2 gap-s">
        {choices.map(({ id, icon, label }) => (
          <Label className={sourceChoice} key={id === undefined ? "own" : `source-${id}`} unstyled>
            <Input
              checked={source === id}
              className="sr-only start-0 top-0"
              name={name}
              onChange={() => onSourceChange(id)}
              type="radio"
              unstyled
            />
            {icon && (
              <span aria-hidden="true" className="shrink-0 [&_svg]:size-3.5">
                {icon}
              </span>
            )}
            <span>{label}</span>
          </Label>
        ))}
      </div>
      {source !== undefined && (
        <SourceItems {...{ emptyMessage, itemIds, items, note, onItemIdsChange }} />
      )}
    </fieldset>
  );
}

function SourceItems({
  emptyMessage,
  itemIds,
  items,
  note,
  onItemIdsChange,
}: Pick<SourcePickerProps, "emptyMessage" | "itemIds" | "note" | "onItemIdsChange"> & {
  items: readonly SourcePickerItem[];
}) {
  function selectItem(id: string, checked: boolean) {
    const selected = itemIds ?? items.map((item) => item.id);
    onItemIdsChange(checked ? [...selected, id] : selected.filter((itemId) => itemId !== id));
  }

  return (
    <div className="grid min-w-0 gap-2.5 border-t border-border pt-2.5">
      <Label className="flex min-h-6 min-w-0 cursor-pointer items-center gap-sm text-sm" unstyled>
        <Checkbox
          checked={itemIds === undefined}
          onCheckedChange={(checked) => onItemIdsChange(checked === true ? undefined : [])}
        />
        <span>All current and future items</span>
      </Label>
      {items.map(({ id, thumbnail, title }) => (
        <Label
          className="flex min-h-[43px] min-w-0 cursor-pointer items-center gap-2.5 rounded-[9px] border border-border bg-background px-2.5 py-xs text-sm has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-muted"
          key={id}
          unstyled
        >
          {thumbnail && (
            <span
              aria-hidden="true"
              className="h-[31px] w-[51px] shrink-0 overflow-hidden rounded-sm"
            >
              {thumbnail}
            </span>
          )}
          <span className="min-w-0 flex-1 wrap-anywhere">{title}</span>
          <Checkbox
            checked={itemIds?.includes(id) ?? true}
            onCheckedChange={(checked) => selectItem(id, checked === true)}
          />
        </Label>
      ))}
      {items.length === 0 && <p className="text-xs text-muted-foreground">{emptyMessage}</p>}
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
