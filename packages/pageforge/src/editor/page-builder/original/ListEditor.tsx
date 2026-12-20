"use client";

import {
  type PageForgeListItem,
  type PageForgeListSection,
  pageForgeListIcons,
  pageForgeListLimits,
} from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { MoveButtons, moveItem } from "@mydevstudio/ui/sortable-list";
import { TextField } from "@mydevstudio/ui/text-field";
import { Textarea } from "@mydevstudio/ui/textarea";

/** Field names change with the variant so owners know what each field shows. */
const fieldLabels: Record<string, { meta: string; body: string; url: string }> = {
  faq: { body: "Answer", meta: "Note", url: "Link" },
  links: { body: "Description", meta: "Small caption", url: "Link (HTTPS)" },
  pricing: { body: "Included (one per line)", meta: "Price", url: "Sign-up link" },
  stats: { body: "Description", meta: "Number", url: "Link" },
  steps: { body: "Description", meta: "Date or step label", url: "Link" },
  testimonials: { body: "Quote", meta: "Role or company", url: "Link" },
};
const defaults = { body: "Description", meta: "Label", url: "Link (HTTPS)" };

export function PageForgeListEditor({
  section,
  variant,
  onChange,
}: {
  section: PageForgeListSection;
  variant: string;
  onChange: (section: PageForgeListSection) => void;
}) {
  const labels = fieldLabels[variant] ?? defaults;
  const setItems = (items: PageForgeListItem[]) => onChange({ ...section, items });
  return (
    <fieldset className="grid gap-sm">
      <legend>Items</legend>
      {section.items.map((item, position) => (
        <ItemEditor
          count={section.items.length}
          item={item}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as titles change.
          key={position}
          labels={labels}
          onChange={(next) => setItems(section.items.with(position, next))}
          onMove={(offset) => setItems(moveItem(section.items, position, position + offset))}
          onRemove={() => setItems(section.items.toSpliced(position, 1))}
          position={position}
        />
      ))}
      <div>
        <Button
          disabled={section.items.length >= pageForgeListLimits.items}
          onClick={() => setItems([...section.items, { title: "New item" }])}
          variant="outline"
        >
          Add item
        </Button>
      </div>
    </fieldset>
  );
}

function ItemEditor({
  item,
  labels,
  position,
  count,
  onChange,
  onMove,
  onRemove,
}: {
  item: PageForgeListItem;
  labels: { meta: string; body: string; url: string };
  position: number;
  count: number;
  onChange: (item: PageForgeListItem) => void;
  onMove: (offset: number) => void;
  onRemove: () => void;
}) {
  const optional = (value: string) => value || undefined;
  return (
    <fieldset className="grid gap-xs rounded-lg border border-border p-sm">
      <legend className="px-xs text-sm text-muted-foreground">Item {position + 1}</legend>
      <TextField
        label="Title"
        maxLength={120}
        onChange={(event) => onChange({ ...item, title: event.currentTarget.value })}
        required
        value={item.title}
      />
      <TextField
        label={labels.meta}
        maxLength={pageForgeListLimits.meta}
        onChange={(event) => onChange({ ...item, meta: optional(event.currentTarget.value) })}
        value={item.meta ?? ""}
      />
      <Label className="grid gap-xs">
        {labels.body}
        <Textarea
          maxLength={pageForgeListLimits.body}
          onChange={(event) => onChange({ ...item, body: optional(event.currentTarget.value) })}
          value={item.body ?? ""}
        />
      </Label>
      <TextField
        label={labels.url}
        maxLength={2000}
        onChange={(event) => onChange({ ...item, url: optional(event.currentTarget.value) })}
        placeholder="https://"
        type="url"
        value={item.url ?? ""}
      />
      <Label className="grid gap-xs">
        Icon
        <SelectField
          emptyLabel="No icon"
          onValueChange={(choice) =>
            onChange({
              ...item,
              icon: pageForgeListIcons.find((icon) => icon === choice),
            })
          }
          value={item.icon ?? ""}
        >
          {pageForgeListIcons.map((icon) => (
            <SelectItem key={icon} value={icon}>
              {icon}
            </SelectItem>
          ))}
        </SelectField>
      </Label>
      <Label className="flex items-center gap-xs">
        <Checkbox
          checked={item.highlight ?? false}
          onCheckedChange={(checked) =>
            onChange({ ...item, highlight: checked === true ? true : undefined })
          }
        />
        Highlight this item
      </Label>
      <div className="flex flex-wrap gap-xs">
        <MoveButtons count={count} index={position} move={onMove} size="md" text />
        <Button onClick={onRemove} variant="ghost">
          Remove item
        </Button>
      </div>
    </fieldset>
  );
}
