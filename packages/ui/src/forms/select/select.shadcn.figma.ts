// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=8-302
// source=packages/ui/src/forms/select/select.tsx
// component=Select

import figma from "figma";

import { text } from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const placeholder = text(layer, "Select an option", "Select an option");
const withPadding = layer.getBoolean("padding left");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <Select>
      <SelectTrigger aria-label="Fruit"${renderProp("className", withPadding ? undefined : "pl-2")}>
        <SelectValue placeholder={${JSON.stringify(placeholder)}} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
      </SelectContent>
    </Select>
  `,
  id: "shadcn-foundation-select",
  imports: [
    'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/core/select";',
  ],
};
