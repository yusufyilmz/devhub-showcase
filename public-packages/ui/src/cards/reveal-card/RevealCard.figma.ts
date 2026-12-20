// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-703
// source=public-packages/ui/src/cards/reveal-card/RevealCard.tsx
// component=RevealCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  compact: "compact",
  expanded: "expanded",
});
const mode = instance.getEnum("Mode", {
  quiet: "quiet",
  rich: "rich",
  standard: "standard",
});

export default {
  example: figma.code`<RevealCard${renderProp("mode", mode)}${renderProp("defaultExpanded", state === "expanded")}${renderProp("heading", instance.getString("Heading"))}${renderProp("brief", instance.getString("Brief"))}${renderProp("details", instance.getString("Details"))} />`,
  id: "mydevstudio-v2-reveal-card",
  imports: ['import { RevealCard } from "@mydevstudio/ui/reveal-card";'],
  metadata: { nestable: false },
};
