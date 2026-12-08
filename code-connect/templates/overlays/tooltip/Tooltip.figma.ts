// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=220-2801
// source=packages/ui/src/core/tooltip.tsx
// component=Tooltip

import figma from "figma";

const label = figma.selectedInstance.getString("Label") ?? "Share a private preview.";
export default {
  example: figma.code`<Tooltip side="top" sideOffset={6} title={${JSON.stringify(label)}}>
  <Button aria-label="About sharing" size="icon" variant="outline"><Info aria-hidden="true" /></Button>
</Tooltip>`,
  id: "mydevstudio-overlays-tooltip",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Tooltip } from "@shared/ui/tooltip";',
    'import { Info } from "lucide-react";',
  ],
};
