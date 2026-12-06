// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=20-1084
// source=packages/ui/src/layout/scrollable-container/ScrollArea.tsx
// component=ScrollArea

import figma from "figma";

import { firstText, instances, join, jsxText, text } from "./layers";

const layer = figma.selectedInstance;
const tagList = instances(layer, "scroll list item");

export default {
  example: figma.code`
    <ScrollArea className="h-48 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-medium">${jsxText(text(layer, "Tags", "Tags"))}</h4>
        ${join(
          tagList.map(
            (item, index) => figma.code`
          ${index > 0 ? figma.code`<Separator className="my-2" />` : null}
          <div className="text-sm">${jsxText(firstText(item, "v1.2.0-beta.50"))}</div>
        `,
          ),
        )}
      </div>
    </ScrollArea>
  `,
  id: "shadcn-foundation-scroll-area",
  imports: [
    'import { ScrollArea } from "@shared/ui/scrollable-container";',
    'import { Separator } from "@shared/ui/core/separator";',
  ],
};
