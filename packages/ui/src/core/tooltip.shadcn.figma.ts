// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-896
// source=packages/ui/src/core/tooltip.tsx
// component=Tooltip

import figma from "figma";

import { jsxText, text } from "../../scripts/code-connect/shadcn/layers";

const label = text(figma.selectedInstance, "Add to library", "Add to library");

export default {
  example: figma.code`
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild><Button variant="outline">Add</Button></TooltipTrigger>
        <TooltipContent>${jsxText(label)}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  `,
  id: "shadcn-foundation-tooltip",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@shared/ui/core/tooltip";',
  ],
};
