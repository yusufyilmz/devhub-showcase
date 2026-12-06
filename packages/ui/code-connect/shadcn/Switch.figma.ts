// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=9-338
// source=packages/ui/src/buttons/switch/Switch.tsx
// component=Switch

import figma from "figma";

import { jsxText, text } from "./layers";

const layer = figma.selectedInstance;
const checked = layer.getEnum("state", { off: false, on: true });
const label = text(layer, "Label", "Airplane mode");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <div className="flex items-center gap-2">
      <Switch id="foundation-airplane-mode"${renderProp("defaultChecked", checked)} />
      <Label htmlFor="foundation-airplane-mode">${jsxText(label)}</Label>
    </div>
  `,
  id: "shadcn-foundation-switch",
  imports: [
    'import { Switch } from "@shared/ui/switch";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
