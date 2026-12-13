"use client";
import { Plus, X } from "lucide-react";

import { format } from "@shared/i18n";
import { useMessages } from "@shared/i18n/react";
import type { MealIngredient } from "@shared/types";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { Label } from "../../forms/label";

export interface IngredientEditorProps {
  items: MealIngredient[];
  mealTaskId: string;
  onChange: (items: MealIngredient[]) => void;
}
export function IngredientEditor({ mealTaskId, items, onChange }: IngredientEditorProps) {
  const { ingredientEditor: messages } = useMessages().fitness;
  const patch = (id: string, changes: Partial<MealIngredient>) =>
    onChange(items.map((i) => (i.id === id ? { ...i, ...changes } : i)));
  return (
    <section className="grid gap-3 border-t border-border pt-4">
      <h3 className="font-medium">{messages.title}</h3>
      <p className="text-sm text-muted-foreground">{messages.hint}</p>
      {items.map((item) => (
        <div
          className="grid min-w-0 gap-4 rounded-lg border border-border bg-card p-4"
          key={item.id}
        >
          <div className="flex items-end gap-2">
            <Label className="grid flex-1 gap-2">
              {messages.name}
              <Input
                onChange={(e) =>
                  patch(item.id, {
                    ingredientKey: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                    name: e.target.value,
                  })
                }
                required
                value={item.name}
              />
            </Label>
            <Button
              aria-label={
                item.name ? format(messages.removeNamed, { name: item.name }) : messages.remove
              }
              onClick={() => onChange(items.filter((i) => i.id !== item.id))}
              size="icon"
              type="button"
              variant="ghost"
            >
              <X aria-hidden="true" size={16} />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Label className="grid gap-2">
              {messages.minimum}
              <Input
                min="0"
                onChange={(e) => {
                  const v = e.target.value === "" ? null : Number(e.target.value);
                  patch(item.id, {
                    quantityMax: v === null ? null : Math.max(v, item.quantityMax ?? v),
                    quantityMin: v,
                  });
                }}
                step="any"
                type="number"
                value={item.quantityMin ?? ""}
              />
            </Label>
            <Label className="grid gap-2">
              {messages.maximum}
              <Input
                min="0"
                onChange={(e) => {
                  const v = e.target.value === "" ? null : Number(e.target.value);
                  patch(item.id, {
                    quantityMax: v,
                    quantityMin: v === null ? null : (item.quantityMin ?? v),
                  });
                }}
                step="any"
                type="number"
                value={item.quantityMax ?? ""}
              />
            </Label>
            <Label className="grid gap-2">
              {messages.unit}
              <Input
                onChange={(e) => patch(item.id, { unit: e.target.value })}
                required
                value={item.unit}
              />
            </Label>
          </div>
          <Label className="grid gap-2">
            {messages.group}
            <Input
              onChange={(e) => patch(item.id, { groupId: e.target.value })}
              required
              value={item.groupId}
            />
          </Label>
          <div className="flex flex-wrap gap-4">
            <Label className="flex items-center gap-2">
              <Input
                checked={item.isChoice}
                className="size-4 shrink-0"
                onChange={(e) => patch(item.id, { isChoice: e.target.checked })}
                type="checkbox"
              />
              {messages.choice}
            </Label>
            <Label className="flex items-center gap-2">
              <Input
                checked={item.optional}
                className="size-4 shrink-0"
                onChange={(e) => patch(item.id, { optional: e.target.checked })}
                type="checkbox"
              />
              {messages.optional}
            </Label>
          </div>
          <Label className="grid gap-2">
            {messages.note}
            <Input onChange={(e) => patch(item.id, { note: e.target.value })} value={item.note} />
          </Label>
        </div>
      ))}
      <Button
        className="justify-self-start"
        onClick={() =>
          onChange([
            ...items,
            {
              groupId: crypto.randomUUID(),
              id: crypto.randomUUID(),
              ingredientKey: "new-ingredient",
              isChoice: false,
              mealTaskId,
              name: "",
              note: "",
              optional: false,
              position: items.length,
              quantityMax: null,
              quantityMin: null,
              unit: "g",
            },
          ])
        }
        type="button"
        variant="outline"
      >
        <Plus aria-hidden="true" size={16} />
        {messages.addIngredient}
      </Button>
    </section>
  );
}
