// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=729-8044
// source=packages/ui-v2/src/overlays/lightbox/Lightbox.tsx
// component=Lightbox

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const label = instance.getBoolean("Show dialog label#729:35")
  ? instance.getString("Dialog label#729:30")
  : undefined;
const showImageLabels = instance.getBoolean("Show image labels#729:50");
const title = instance.getString("Image title#729:40");
const description = instance.getString("Image description#729:45");
const showActionLink = instance.getBoolean("Show action link#2669:8");
const multiple =
  instance.getEnum("Items", { Multiple: "Multiple", Single: "Single" }) === "Multiple";

export default {
  example: figma.code`<Lightbox${renderProp("index", 0)}${renderProp("label", label)}${renderProp("showImageLabels", showImageLabels)} items={[{ id: "preview", title: "${title}", description: "${description}", content: <img alt="" />${showActionLink ? ', href: "#"' : ""} }${multiple ? ', { id: "next", title: "Next preview", content: <img alt="" /> }' : ""}]} onIndexChange={() => {}} />`,
  id: "mydevstudio-v2-lightbox",
  imports: ['import { Lightbox } from "@shared/ui-v2/lightbox";'],
  metadata: { nestable: false },
};
