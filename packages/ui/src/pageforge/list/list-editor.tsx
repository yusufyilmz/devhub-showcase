"use client";

import {
  type PageForgeListItem,
  type PageForgeListSection,
  pageForgeListIcons,
  pageForgeListLimits,
} from "@shared/types";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox/checkbox";
import { Input } from "../../forms/input/input";
import { Label } from "../../forms/label/label";
import { NativeSelect } from "../../forms/native-select/native-select";
import { Textarea } from "../../forms/textarea/textarea";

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
  function move(from: number, to: number) {
    const items = [...section.items];
    const [entry] = items.splice(from, 1);
    if (!entry) return;
    items.splice(to, 0, entry);
    setItems(items);
  }
  return (
    <fieldset className="grid gap-sm">
      <legend>Items</legend>
      {section.items.map((item, position) => (
        <ItemEditor
          canMoveDown={position < section.items.length - 1}
          canMoveUp={position > 0}
          item={item}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as titles change.
          key={position}
          labels={labels}
          onChange={(next) =>
            setItems(section.items.map((entry, index) => (index === position ? next : entry)))
          }
          onMove={(offset) => move(position, position + offset)}
          onRemove={() => setItems(section.items.filter((_entry, index) => index !== position))}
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
  canMoveUp,
  canMoveDown,
  onChange,
  onMove,
  onRemove,
}: {
  item: PageForgeListItem;
  labels: { meta: string; body: string; url: string };
  position: number;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onChange: (item: PageForgeListItem) => void;
  onMove: (offset: number) => void;
  onRemove: () => void;
}) {
  const optional = (value: string) => value || undefined;
  return (
    <fieldset className="grid gap-xs rounded-lg border border-border p-sm">
      <legend className="px-xs text-sm text-muted-foreground">Item {position + 1}</legend>
      <Label className="grid gap-xs">
        Title
        <Input
          maxLength={120}
          onChange={(event) => onChange({ ...item, title: event.currentTarget.value })}
          required
          value={item.title}
        />
      </Label>
      <Label className="grid gap-xs">
        {labels.meta}
        <Input
          maxLength={pageForgeListLimits.meta}
          onChange={(event) => onChange({ ...item, meta: optional(event.currentTarget.value) })}
          value={item.meta ?? ""}
        />
      </Label>
      <Label className="grid gap-xs">
        {labels.body}
        <Textarea
          maxLength={pageForgeListLimits.body}
          onChange={(event) => onChange({ ...item, body: optional(event.currentTarget.value) })}
          value={item.body ?? ""}
        />
      </Label>
      <Label className="grid gap-xs">
        {labels.url}
        <Input
          maxLength={2000}
          onChange={(event) => onChange({ ...item, url: optional(event.currentTarget.value) })}
          placeholder="https://"
          type="url"
          value={item.url ?? ""}
        />
      </Label>
      <Label className="grid gap-xs">
        Icon
        <NativeSelect
          onChange={(event) =>
            onChange({
              ...item,
              icon: pageForgeListIcons.find((icon) => icon === event.currentTarget.value),
            })
          }
          value={item.icon ?? ""}
        >
          <option value="">No icon</option>
          {pageForgeListIcons.map((icon) => (
            <option key={icon} value={icon}>
              {icon}
            </option>
          ))}
        </NativeSelect>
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
        <Button disabled={!canMoveUp} onClick={() => onMove(-1)} variant="ghost">
          Move up
        </Button>
        <Button disabled={!canMoveDown} onClick={() => onMove(1)} variant="ghost">
          Move down
        </Button>
        <Button onClick={onRemove} variant="ghost">
          Remove item
        </Button>
      </div>
    </fieldset>
  );
}
