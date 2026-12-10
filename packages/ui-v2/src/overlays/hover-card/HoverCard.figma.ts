// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=228-3241
// source=packages/ui-v2/src/overlays/hover-card/HoverCard.tsx
// component=HoverCardContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const side =
  instance.getEnum("side", { bottom: "bottom", left: "left", right: "right", top: "top" }) ?? "top";
const width = instance.getEnum("width", { default: "default", wide: "wide" }) ?? "default";

export default {
  example: figma.code`<HoverCardContent${renderProp("side", side)}${renderProp("width", width)}>${instance.getString("Preview content#228:30")}</HoverCardContent>`,
  id: "mydevstudio-v2-hover-card",
  imports: [
    'import { HoverCard, HoverCardContent, HoverCardTrigger } from "@shared/ui-v2/hover-card";',
  ],
  metadata: { nestable: true },
};
