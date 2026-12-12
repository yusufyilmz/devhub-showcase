// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=122-517
// source=packages/ui-v2/src/actions/cta-block/CTABlock.tsx
// component=CTABlock

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
// Figma "Type" combines the variant and the compact layout, for example "landing compact".
const type = instance.getEnum("Type", {
  landing: "landing",
  "landing compact": "landing compact",
  standard: "standard",
  "standard compact": "standard compact",
});
const variant = type.includes("landing") ? "landing" : "standard";
const layout = type.includes("compact") ? "compact" : "default";
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const shown = (flag: string, text: string) =>
  instance.getBoolean(flag) ? instance.getString(text) : undefined;
const actions = swap("actions", instance.getBoolean("Show actions"));

export default {
  example: figma.code`<CTABlock${renderProp("headingId", "cta-heading")}${renderProp("variant", variant)}${renderProp("layout", layout)}${renderProp("title", instance.getString("title"))}${renderProp("eyebrow", shown("Show eyebrow", "eyebrow"))}${renderProp("description", shown("Show description", "description"))}${renderProp("note", shown("Show note", "note"))}${actions ? figma.code` actions={${actions}}` : ""} />`,
  id: "mydevstudio-v2-cta-block",
  imports: ['import { CTABlock } from "@shared/ui-v2/cta-block";'],
  metadata: { nestable: true },
};
