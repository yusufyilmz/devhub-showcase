"use client";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input/input";
import { Label } from "../../forms/label/label";
import { NativeSelect } from "../../forms/native-select/native-select";
import type { PageForgeMenu } from "./menu-content";

type Category = PageForgeMenu["categories"][number];
type Item = Category["items"][number];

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
        <NativeSelect
          onChange={(event) => {
            const currency = (["EUR", "GBP", "USD", "TRY"] as const).find(
              (code) => code === event.currentTarget.value,
            );
            if (currency) onChange({ ...menu, currency });
          }}
          value={menu.currency}
        >
          {["EUR", "GBP", "USD", "TRY"].map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </NativeSelect>
      </Label>
      {menu.categories.map((category, position) => (
        <CategoryEditor
          category={category}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as editable names change.
          key={position}
          onChange={(next) =>
            setCategories(
              menu.categories.map((entry, index) => (position === index ? next : entry)),
            )
          }
          onRemove={() =>
            setCategories(menu.categories.filter((_entry, index) => index !== position))
          }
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
      <Label className="grid gap-xs">
        Category name
        <Input
          maxLength={120}
          onChange={(event) => onChange({ ...category, name: event.currentTarget.value })}
          value={category.name}
        />
      </Label>
      {category.items.map((item, position) => (
        <ItemEditor
          item={item}
          // biome-ignore lint/suspicious/noArrayIndexKey: Stable position preserves focus as editable names change.
          key={position}
          onChange={(next) =>
            setItems(category.items.map((entry, index) => (position === index ? next : entry)))
          }
          onRemove={() => setItems(category.items.filter((_entry, index) => index !== position))}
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
      <Label className="grid gap-xs">
        Item name
        <Input
          maxLength={120}
          onChange={(event) => onChange({ ...item, name: event.currentTarget.value })}
          value={item.name}
        />
      </Label>
      <Label className="grid gap-xs">
        Price
        <Input
          max={100000}
          min={0}
          onChange={(event) =>
            onChange({
              ...item,
              price:
                event.currentTarget.value === "" ? undefined : event.currentTarget.valueAsNumber,
            })
          }
          step="0.01"
          type="number"
          value={item.price ?? ""}
        />
      </Label>
      <Label className="grid gap-xs">
        Dietary label
        <Input
          maxLength={120}
          onChange={(event) => onChange({ ...item, dietary: event.currentTarget.value })}
          value={item.dietary ?? ""}
        />
      </Label>
      <div>
        <Button onClick={onRemove} variant="ghost">
          Remove item
        </Button>
      </div>
    </div>
  );
}
