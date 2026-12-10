// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-703
// source=packages/ui-v2/src/cards/reveal-card/RevealCard.tsx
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
  example: figma.code`<RevealCard${renderProp("mode", mode)}${renderProp("defaultExpanded", state === "expanded")} heading=${instance.getString("Heading#136:15")} brief=${instance.getString("Brief#136:18")} details=${instance.getString("Details#136:21")} />`,
  id: "mydevstudio-v2-reveal-card",
  imports: ['import { RevealCard } from "@shared/ui-v2/reveal-card";'],
  metadata: { nestable: false },
};
