// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-888
// source=packages/ui/src/core/popover.tsx
// component=Popover

import figma from "figma";

import { instances, join, jsxText, text } from "../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const title = text(layer, "Dimensions", "Dimensions");
const description = "Set the dimensions for the layer.";
const fields = join(
  instances(layer, "input").map((input, index) => {
    const label = text(input, "Width", "Dimension");
    const value = text(input, "100%");
    const id = `foundation-dimension-${index + 1}`;
    return figma.code`
    <div className="grid grid-cols-2 items-center gap-2">
      <Label htmlFor={${JSON.stringify(id)}}>${jsxText(label)}</Label>
      <Input id={${JSON.stringify(id)}} defaultValue={${JSON.stringify(value)}} />
    </div>
  `;
  }),
);

export default {
  example: figma.code`
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">${jsxText(title)}</Button></PopoverTrigger>
      <PopoverContent className="grid gap-4">
        <PopoverHeader>
          <PopoverTitle>${jsxText(title)}</PopoverTitle>
          <PopoverDescription>${jsxText(text(layer, description, description))}</PopoverDescription>
        </PopoverHeader>
        ${fields}
      </PopoverContent>
    </Popover>
  `,
  id: "shadcn-foundation-popover",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@shared/ui/core/popover";',
    'import { Input } from "@shared/ui/core/input";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
