// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2542-1796
// source=packages/ui-v2/src/displays/content-tabs/ContentTabs.tsx
// component=ContentTabs

import figma from "figma";

const instance = figma.selectedInstance;
const selected = instance.getEnum("Selected", {
  Product: "product",
  Research: "research",
  Systems: "systems",
});

export default {
  example: figma.code`<ContentTabs
  label="Work areas"
  defaultSelectedId="${selected}"
  items={[
    { id: "research", title: "Research", content: "Understand the people you are designing for." },
    { id: "product", title: "Product", content: "Shape the product flow around one outcome." },
    { id: "systems", title: "Systems", content: "Build reusable components and tokens." },
  ]}
/>`,
  id: "mydevstudio-v2-content-tabs",
  imports: ['import { ContentTabs } from "@shared/ui-v2/content-tabs";'],
};
