// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1371
// source=packages/ui-v2/src/sections/section-header/SectionHeader.tsx
// component=SectionHeader

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Compact: "compact",
  Inline: "inline",
  Stacked: "stacked",
});
const actionsVisible = instance.getBoolean("Show actions#2540:5");

export default {
  example: figma.code`<SectionHeader id="section-heading" level={2} title="Section title"${renderProp("layout", layout)}${actionsVisible ? figma.code` actions={<>{/* Header actions */}</>}` : undefined} />`,
  id: "mydevstudio-v2-section-header",
  imports: ['import { SectionHeader } from "@shared/ui-v2/section-header";'],
  metadata: { nestable: true },
};
