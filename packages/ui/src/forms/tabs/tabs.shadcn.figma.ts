// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-492
// source=packages/ui/src/forms/tabs/tabs.tsx
// component=Tabs

import figma from "figma";

import {
  firstText,
  instances,
  join,
  jsxText,
  text,
} from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const tabs = instances(layer, "tab item");
const card = layer.findInstance("tab card");
const activeIndex = Math.max(
  0,
  tabs.findIndex((tab) => tab.getPropertyValue("state") === "selected"),
);
const defaultLabels = ["Account", "Password"];
const save = card.type === "INSTANCE" ? text(card, "Continue", "Save changes") : "Save changes";
const description = "Make changes to your account here. Click save when you're done.";
const activePanel =
  card.type === "INSTANCE"
    ? figma.code`
  <p>${jsxText(text(card, description, description))}</p>
  <div className="grid gap-2">
    ${join(
      instances(card, "input").map((input, index) => {
        const field = `foundation-tab-field-${index + 1}`;
        const label = text(input, "Email", index === 0 ? "Name" : "Username");
        return figma.code`<Label htmlFor={${JSON.stringify(field)}}>${jsxText(label)}</Label>
<Input id={${JSON.stringify(field)}} />`;
      }),
    )}
    <Button>${jsxText(save)}</Button>
  </div>
`
    : null;
const tabValue = (index: number) => JSON.stringify(`tab-${index + 1}`);
const triggers = join(
  tabs.map(
    (tab, index) => figma.code`
  <TabsTrigger value={${tabValue(index)}}>${jsxText(firstText(tab, defaultLabels[index] ?? `Tab ${index + 1}`))}</TabsTrigger>
`,
  ),
);
const panels = join(
  tabs.map(
    (tab, index) => figma.code`
  <TabsContent value={${tabValue(index)}}>${index === activeIndex ? activePanel : figma.code`<p>${jsxText(firstText(tab, defaultLabels[index] ?? `Tab ${index + 1}`))}</p>`}</TabsContent>
`,
  ),
);

export default {
  example: figma.code`
    <Tabs defaultValue={${tabValue(activeIndex)}}>
      <TabsList aria-label="Account settings">${triggers}</TabsList>
      ${panels}
    </Tabs>
  `,
  id: "shadcn-foundation-tabs",
  imports: [
    'import { Button } from "@shared/ui/button";',
    'import { Input } from "@shared/ui/core/input";',
    'import { Label } from "@shared/ui/core/label";',
    'import { Tabs, TabsContent, TabsList, TabsTrigger } from "@shared/ui/core/tabs";',
  ],
};
