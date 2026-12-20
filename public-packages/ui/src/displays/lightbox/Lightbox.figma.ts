// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=729-8044
// source=public-packages/ui/src/displays/lightbox/Lightbox.tsx
// component=Lightbox

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const label = instance.getBoolean("Show dialog label")
  ? instance.getString("Dialog label")
  : undefined;
const showImageLabels = instance.getBoolean("Show image labels");
const title = instance.getString("Image title");
const description = instance.getString("Image description");
const showActionLink = instance.getBoolean("Show action link");
const multiple =
  instance.getEnum("Items", { Multiple: "Multiple", Single: "Single" }) === "Multiple";

export default {
  example: figma.code`<Lightbox${renderProp("index", 0)}${renderProp("label", label)}${renderProp("showImageLabels", showImageLabels)} items={[{ id: "preview", title: "${title}", description: "${description}", content: <img alt="" />${showActionLink ? ', href: "#"' : ""} }${multiple ? ', { id: "next", title: "Next preview", content: <img alt="" /> }' : ""}]} onIndexChange={() => {}} />`,
  id: "mydevstudio-v2-lightbox",
  imports: ['import { Lightbox } from "@mydevstudio/ui/lightbox";'],
  metadata: { nestable: false },
};
