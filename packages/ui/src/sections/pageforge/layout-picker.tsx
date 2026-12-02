"use client";

import { useId, useState } from "react";

import { type PageForgePage, pageForgeLayoutMoves } from "@shared/lib/schemas/pageforge";

import { Button } from "../../buttons/button";
import { Label } from "../../forms/label";
import { NativeSelect } from "../../forms/native-select";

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
  const [pending, setPending] = useState(false);
  const affected = pageForgeLayoutMoves(document, "flow").length;

  function choose(layout: Layout) {
    if (document.layout === layout) return;
    if (layout === "flow" && affected > 0) {
      setPending(true);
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
          setPending(false);
          choose(event.currentTarget.value === "flow" ? "flow" : "split-scroll");
        }}
        value={pending ? "flow" : document.layout}
      >
        <option value="flow">Flow</option>
        <option value="split-scroll">Split Scroll</option>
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
                onChange({ layout: "flow", relocateAside: true, type: "layout" });
                setPending(false);
                window.document.getElementById(id)?.focus();
              }}
            >
              Move and switch
            </Button>
            <Button
              onClick={() => {
                setPending(false);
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
