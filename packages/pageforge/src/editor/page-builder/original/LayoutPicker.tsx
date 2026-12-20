"use client";

import { useRef, useState } from "react";

import { type PageForgePage, pageForgeLayoutMoves, pageForgeLayouts } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { cn } from "@mydevstudio/ui/cn";
import { LayoutPicker } from "@mydevstudio/ui/layout-picker";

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
          className="rounded-sm bg-border group-has-[:checked]/tile:first:bg-primary"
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
  const pickerRef = useRef<HTMLFieldSetElement>(null);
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
    const radios = pickerRef.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]');
    Array.from(radios ?? [])
      .find((radio) => radio.value === layout)
      ?.focus();
  }

  return (
    <LayoutPicker
      confirmationActions={
        pending ? (
          <>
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
          </>
        ) : undefined
      }
      onValueChange={(id) => {
        const layout = pageForgeLayouts.find((choice) => choice === id);
        if (layout) choose(layout);
      }}
      options={pageForgeLayouts.map((layout) => ({
        description: choices[layout].description,
        id: layout,
        label: choices[layout].label,
        preview: <LayoutPreview layout={layout} />,
      }))}
      ref={pickerRef}
      relocationNotice={
        pending
          ? `${affected} ${affected === 1 ? "section" : "sections"} will move from Aside to Main.`
          : undefined
      }
      title="Page layout"
      value={selected}
    />
  );
}
