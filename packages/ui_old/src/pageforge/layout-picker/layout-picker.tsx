"use client";

import { useId, useState } from "react";

import { cn } from "cn";
import { Check } from "lucide-react";

import { type PageForgePage, pageForgeLayoutMoves, pageForgeLayouts } from "@shared/types";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input/input";
import { Label } from "../../forms/label/label";

type Layout = PageForgePage["layout"];
type LayoutChange = { type: "layout"; layout: Layout; relocateAside: boolean };

const choices = {
  cover: {
    areas: ["hero", "main", "secondary"],
    description: "Big opening",
    diagram:
      "grid-cols-2 grid-rows-3 [&>span:first-child]:col-span-2 [&>span:first-child]:row-span-2",
    label: "Cover",
  },
  flow: {
    areas: ["intro", "first", "second", "third"],
    description: "Stacked, easy reading",
    diagram: "grid-rows-[2fr_1fr_1fr_1fr]",
    label: "Flow",
  },
  gallery: {
    areas: ["one", "two", "three", "four", "five", "six"],
    description: "Pictures first",
    diagram: "grid-cols-3 grid-rows-2",
    label: "Gallery",
  },
  "split-scroll": {
    areas: ["first-text", "first-media", "second-text", "second-media"],
    description: "Sidebar stays in view on wide screens",
    diagram: "grid-cols-2 grid-rows-2",
    label: "Split",
  },
} as const;

function LayoutPreview({ layout }: { layout: Layout }) {
  const { areas, diagram } = choices[layout];
  return (
    <span aria-hidden="true" className={cn("grid h-16 gap-1 rounded-md bg-muted p-1", diagram)}>
      {areas.map((area) => (
        <span
          className="rounded-sm bg-border group-data-[selected=true]:first:bg-primary"
          key={area}
        />
      ))}
    </span>
  );
}

export function PageForgeLayoutPicker({
  document,
  onChange,
}: {
  document: PageForgePage;
  onChange: (change: LayoutChange) => void;
}) {
  const id = useId();
  const [pending, setPending] = useState<Layout>();
  const affected = pending ? pageForgeLayoutMoves(document, pending).length : 0;
  const selected = pending ?? document.layout;

  function choose(layout: Layout) {
    if (document.layout === layout) {
      setPending(undefined);
      return;
    }
    if (pageForgeLayoutMoves(document, layout).length) {
      setPending(layout);
      return;
    }
    setPending(undefined);
    onChange({ layout, relocateAside: false, type: "layout" });
  }

  function focus(layout: Layout) {
    window.document.getElementById(`${id}-${layout}`)?.focus();
  }

  return (
    <fieldset className="@container grid min-w-0 gap-sm">
      <legend className="mb-xs text-sm font-medium">Page layout</legend>
      <div className="grid gap-xs @min-[19rem]:grid-cols-2">
        {pageForgeLayouts.map((layout) => {
          const optionId = `${id}-${layout}`;
          const { description, label } = choices[layout];
          return (
            <Label className="relative block min-w-0" key={layout}>
              <Input
                aria-describedby={`${optionId}-description`}
                aria-labelledby={`${optionId}-label`}
                checked={selected === layout}
                className="peer sr-only"
                id={optionId}
                name={id}
                onChange={() => choose(layout)}
                type="radio"
                value={layout}
              />
              <span
                className="group grid h-full cursor-pointer gap-xs rounded-xl border border-border p-xs hover:bg-muted peer-checked:border-primary peer-checked:ring-1 peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                data-selected={selected === layout}
              >
                <LayoutPreview layout={layout} />
                <span className="relative pe-5">
                  {selected === layout ? (
                    <Check
                      aria-hidden="true"
                      className="absolute end-0 top-0.5 size-4 text-primary"
                    />
                  ) : null}
                  <span className="block text-sm font-medium" id={`${optionId}-label`}>
                    {label}
                  </span>
                  <span
                    className="block text-xs text-muted-foreground"
                    id={`${optionId}-description`}
                  >
                    {description}
                  </span>
                </span>
              </span>
            </Label>
          );
        })}
      </div>
      {pending && (
        <div className="grid gap-sm rounded-lg border border-border p-sm">
          <p role="status">
            {affected === 1
              ? "1 section will move from Aside to Main."
              : `${affected} sections will move from Aside to Main.`}
          </p>
          <div className="flex flex-wrap gap-sm">
            <Button
              onClick={() => {
                onChange({ layout: pending, relocateAside: true, type: "layout" });
                setPending(undefined);
                focus(pending);
              }}
              type="button"
            >
              Move and switch
            </Button>
            <Button
              onClick={() => {
                setPending(undefined);
                focus(document.layout);
              }}
              type="button"
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </fieldset>
  );
}
