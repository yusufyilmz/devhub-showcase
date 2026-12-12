// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2571-3347
// source=packages/ui-v2/src/sections/section-footer/SectionFooter.tsx
// component=SectionFooter

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const showDivider = instance.getBoolean("Show divider#2571:20");
const supportingText = instance.getBoolean("Show supporting text#2571:17")
  ? instance.getString("Supporting text#2571:14")
  : undefined;
const actions = instance.getBoolean("Show actions#2571:11")
  ? figma.code` actions={<>{/* Footer actions */}</>}`
  : undefined;

export default {
  example: figma.code`<SectionFooter${renderProp("layout", layout)}${renderProp("showDivider", showDivider)}${renderProp("supportingText", supportingText)}${actions} />`,
  id: "mydevstudio-v2-section-footer",
  imports: ['import { SectionFooter } from "@shared/ui-v2/section-footer";'],
  metadata: { nestable: true },
};
