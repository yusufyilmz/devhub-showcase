"use client";

import { useState } from "react";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";

export function NavigationEditor({
  pages,
  selected,
}: {
  pages: { id: string; title: string }[];
  selected: string[];
}) {
  const [navigation, setNavigation] = useState(selected);
  const choices = new Map(pages.map(({ id, title }) => [id, title]));

  function move(index: number, offset: number) {
    const next = [...navigation];
    const id = next.splice(index, 1)[0];
    if (id) next.splice(index + offset, 0, id);
    setNavigation(next);
  }

  return (
    <fieldset className="grid gap-sm">
      <legend className="font-medium">Site navigation</legend>
      <Input name="navigation" type="hidden" value={navigation.join(",")} />
      <ol className="grid gap-xs">
        {navigation.map((id, index) => (
          <li
            className="flex flex-wrap items-center gap-xs rounded-lg border border-border p-xs"
            key={id}
          >
            <span className="min-w-32 grow px-xs">{choices.get(id)}</span>
            <Button
              aria-label={`Move ${choices.get(id)} up`}
              disabled={index === 0}
              onClick={() => move(index, -1)}
              type="button"
              variant="outline"
            >
              Up
            </Button>
            <Button
              aria-label={`Move ${choices.get(id)} down`}
              disabled={index === navigation.length - 1}
              onClick={() => move(index, 1)}
              type="button"
              variant="outline"
            >
              Down
            </Button>
            <Button
              aria-label={`Remove ${choices.get(id)} from navigation`}
              onClick={() => setNavigation(navigation.filter((item) => item !== id))}
              type="button"
              variant="ghost"
            >
              Remove
            </Button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-xs">
        {pages
          .filter(({ id }) => !navigation.includes(id))
          .map(({ id, title }) => (
            <Button
              key={id}
              onClick={() => setNavigation([...navigation, id])}
              type="button"
              variant="outline"
            >
              Add {title}
            </Button>
          ))}
      </div>
    </fieldset>
  );
}
