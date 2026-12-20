"use client";

import { useState } from "react";

import { FileText } from "@mydevstudio/ui/icons";
import { Input } from "@mydevstudio/ui/input";
import { MoveButtons, moveItem } from "@mydevstudio/ui/sortable-list";
import { Switch } from "@mydevstudio/ui/switch";

export function NavigationEditor({
  pages,
  selected,
}: {
  pages: { id: string; title: string }[];
  selected: string[];
}) {
  const [navigation, setNavigation] = useState(selected);
  const choices = new Map(pages.map(({ id, title }) => [id, title]));

  return (
    <fieldset className="grid gap-sm">
      <legend className="font-medium">Site navigation</legend>
      <Input name="navigation" type="hidden" value={navigation.join(",")} />
      <ol className="grid gap-xs">
        {[...navigation, ...pages.map((p) => p.id).filter((id) => !navigation.includes(id))].map(
          (id, index) => {
            const title = choices.get(id) ?? "Missing page";
            const enabled = index < navigation.length;
            return (
              <li data-menu-row="" key={id}>
                <FileText />
                <span className="min-w-0 flex-1 truncate">{title}</span>
                {enabled && (
                  <MoveButtons
                    count={navigation.length}
                    index={index}
                    label={title}
                    move={(step) => setNavigation((items) => moveItem(items, index, index + step))}
                  />
                )}
                <Switch
                  aria-label={`Show ${title} in navigation`}
                  checked={enabled}
                  onCheckedChange={(show) =>
                    setNavigation(
                      show ? [...navigation, id] : navigation.filter((item) => item !== id),
                    )
                  }
                />
              </li>
            );
          },
        )}
      </ol>
    </fieldset>
  );
}
