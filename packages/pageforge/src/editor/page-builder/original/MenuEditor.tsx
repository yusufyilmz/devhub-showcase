"use client";

import type { PageForgeSection } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";
import { TextField } from "@mydevstudio/ui/text-field";

export type PageForgeMenu = NonNullable<Extract<PageForgeSection, { kind: "text" }>["menu"]>;

type Category = PageForgeMenu["categories"][number];
type Item = Category["items"][number];
const currencies = ["EUR", "GBP", "USD", "TRY"] as const;

export function PageForgeMenuEditor({
  menu,
  onChange,
}: {
  menu: PageForgeMenu;
  onChange: (menu: PageForgeMenu) => void;
}) {
  function setCategories(categories: Category[]) {
    onChange({ ...menu, categories });
  }
  return (
    <fieldset className="grid gap-sm">
      <legend>Menu categories and prices</legend>
      <Label className="grid gap-xs">
        Currency
        <SelectField
          onValueChange={(choice) => {
            const currency = currencies.find((code) => code === choice);
            if (currency) onChange({ ...menu, currency });
          }}
          value={menu.currency}
        >
          {currencies.map((code) => (
            <SelectItem key={code} value={code}>
              {code}
            </SelectItem>
          ))}
        </SelectField>
      </Label>
      {menu.categories.map((category, position) => (
        <CategoryEditor
          category={category}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as editable names change.
          key={position}
          onChange={(next) => setCategories(menu.categories.with(position, next))}
          onRemove={() => setCategories(menu.categories.toSpliced(position, 1))}
        />
      ))}
      <div>
        <Button
          disabled={menu.categories.length >= 12}
          onClick={() => setCategories([...menu.categories, { items: [], name: "New category" }])}
          variant="outline"
        >
          Add menu category
        </Button>
      </div>
    </fieldset>
  );
}

function CategoryEditor({
  category,
  onChange,
  onRemove,
}: {
  category: Category;
  onChange: (category: Category) => void;
  onRemove: () => void;
}) {
  const setItems = (items: Item[]) => onChange({ ...category, items });
  return (
    <fieldset className="grid gap-sm rounded-lg border border-border p-sm">
      <TextField
        label="Category name"
        maxLength={120}
        onChange={(event) => onChange({ ...category, name: event.currentTarget.value })}
        value={category.name}
      />
      {category.items.map((item, position) => (
        <ItemEditor
          item={item}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as editable names change.
          key={position}
          onChange={(next) => setItems(category.items.with(position, next))}
          onRemove={() => setItems(category.items.toSpliced(position, 1))}
        />
      ))}
      <div className="flex flex-wrap gap-xs">
        <Button
          disabled={category.items.length >= 30}
          onClick={() => setItems([...category.items, { name: "New item" }])}
          variant="outline"
        >
          Add menu item
        </Button>
        <Button onClick={onRemove} variant="ghost">
          Remove category
        </Button>
      </div>
    </fieldset>
  );
}

function ItemEditor({
  item,
  onChange,
  onRemove,
}: {
  item: Item;
  onChange: (item: Item) => void;
  onRemove: () => void;
}) {
  return (
    <div className="grid gap-xs rounded-lg border border-border p-xs">
      <TextField
        label="Item name"
        maxLength={120}
        onChange={(event) => onChange({ ...item, name: event.currentTarget.value })}
        value={item.name}
      />
      <TextField
        label="Price"
        max={100000}
        min={0}
        onChange={(event) =>
          onChange({
            ...item,
            price: event.currentTarget.value === "" ? undefined : event.currentTarget.valueAsNumber,
          })
        }
        step="0.01"
        type="number"
        value={item.price ?? ""}
      />
      <TextField
        label="Dietary label"
        maxLength={120}
        onChange={(event) => onChange({ ...item, dietary: event.currentTarget.value })}
        value={item.dietary ?? ""}
      />
      <div>
        <Button onClick={onRemove} variant="ghost">
          Remove item
        </Button>
      </div>
    </div>
  );
}
