// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-2142
// source=packages/ui/src/layout/separator/separator.tsx
// component=Separator

import figma from "figma";

import { jsxText, text } from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const title = "Radix Primitives";
const description = "An open-source UI component library.";

export default {
  example: figma.code`
    <div className="grid gap-3">
      <div>
        <p className="font-medium">${jsxText(text(layer, title, title))}</p>
        <p className="text-sm text-muted-foreground">${jsxText(text(layer, description, description))}</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>${jsxText(text(layer, "Blog", "Blog"))}</span>
        <Separator orientation="vertical" />
        <span>${jsxText(text(layer, "Docs", "Docs"))}</span>
        <Separator orientation="vertical" />
        <span>${jsxText(text(layer, "Source", "Source"))}</span>
      </div>
    </div>
  `,
  id: "shadcn-foundation-separator",
  imports: ['import { Separator } from "@shared/ui/core/separator";'],
};
