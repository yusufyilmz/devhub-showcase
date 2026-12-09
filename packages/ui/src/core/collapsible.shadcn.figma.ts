// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-2293
// source=packages/ui/src/core/collapsible.tsx
// component=Collapsible

import figma from "figma";

import {
  firstText,
  instances,
  join,
  jsxText,
  text,
} from "../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const open = layer.getEnum("state", { closed: false, open: true });
const summary = text(layer, "@peduarte stared 3 repositories", "Starred repositories");
const [first, ...rest] = instances(layer, "input");
const repositoryNames = ["@radix-ui/colors", "@stitches/react"];
const repository = (name: string) =>
  figma.code`<Input aria-label="Repository" readOnly value={${JSON.stringify(name)}} />`;
const items = join(
  rest.map((item, index) => repository(firstText(item, repositoryNames[index] ?? ""))),
);
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`
    <Collapsible${renderProp("defaultOpen", open)} className="grid gap-2">
      <div className="flex items-center justify-between gap-2">
        <p>${jsxText(summary)}</p>
        <CollapsibleTrigger asChild>
          <Button aria-label="Toggle repositories" size="icon" variant="ghost"><ChevronsUpDown aria-hidden /></Button>
        </CollapsibleTrigger>
      </div>
      ${first ? repository(firstText(first, "@radix-ui/primitives")) : null}
      <CollapsibleContent className="grid gap-2">${items}</CollapsibleContent>
    </Collapsible>
  `,
  id: "shadcn-foundation-collapsible",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@shared/ui/core/collapsible";',
    'import { Input } from "@shared/ui/core/input";',
    'import { ChevronsUpDown } from "lucide-react";',
  ],
};
