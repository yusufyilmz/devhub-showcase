// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1-117
// source=packages/ui/src/forms/checkbox/checkbox.tsx
// component=Checkbox

import figma from "figma";

import { jsxText, text } from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const withDescription = layer.getEnum("state", { default: false, "with text": true });
const label = text(layer, "Accept terms and condition", "Accept terms and conditions");
const descriptionLayer = "You agree to our Terms of Service and Privacy Policy.";
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <div className="flex items-start gap-2">
      <Checkbox id="foundation-terms"${renderProp("aria-describedby", withDescription ? "foundation-terms-description" : undefined)} />
      <div className="grid gap-1">
        <Label htmlFor="foundation-terms">${jsxText(label)}</Label>
        ${withDescription ? figma.code`<p id="foundation-terms-description" className="text-sm text-muted-foreground">${jsxText(text(layer, descriptionLayer, descriptionLayer))}</p>` : null}
      </div>
    </div>
  `,
  id: "shadcn-foundation-checkbox",
  imports: [
    'import { Checkbox } from "@shared/ui/core/checkbox";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
