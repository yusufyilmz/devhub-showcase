"use client";

import { useId, useState } from "react";

import {
  type PageForgePage,
  pageForgeLayoutMoves,
  pageForgeLayouts,
} from "@shared/lib/schemas/pageforge";

import { Button } from "../actions/button";
import { Label } from "../forms/label/label";
import { NativeSelect } from "../forms/native-select/native-select";

type Layout = PageForgePage["layout"];
type LayoutChange = { type: "layout"; layout: Layout; relocateAside: boolean };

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

  function choose(layout: Layout) {
    if (document.layout === layout) return;
    if (pageForgeLayoutMoves(document, layout).length) {
      setPending(layout);
      return;
    }
    onChange({ layout, relocateAside: false, type: "layout" });
  }

  return (
    <div className="grid max-w-lg gap-sm">
      <Label className="text-sm font-medium" htmlFor={id}>
        Page layout
      </Label>
      <NativeSelect
        id={id}
        onChange={(event) => {
          setPending(undefined);
          const layout = pageForgeLayouts.find((entry) => entry === event.currentTarget.value);
          if (layout) choose(layout);
        }}
        value={pending ?? document.layout}
      >
        <option value="flow">Flow</option>
        <option value="split-scroll">Split Scroll</option>
        <option value="cover">Cover</option>
        <option value="gallery">Gallery</option>
      </NativeSelect>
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
                window.document.getElementById(id)?.focus();
              }}
            >
              Move and switch
            </Button>
            <Button
              onClick={() => {
                setPending(undefined);
                window.document.getElementById(id)?.focus();
              }}
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
