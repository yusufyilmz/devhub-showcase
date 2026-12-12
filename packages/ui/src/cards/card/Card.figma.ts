// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-474
// source=packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("Type", {
  default: "default",
  elevated: "elevated",
  ghost: "ghost",
  glass: "glass",
  gradient: "gradient",
  outline: "outline",
  subtle: "subtle",
});
const layout = instance.getEnum("layout", {
  custom: "custom",
  plain: "plain",
  stack: "stack",
});
const showDescription = instance.getBoolean("Show description");
const showBody = instance.getBoolean("Show body");

/** Each effect layer is an exposed nested instance; "None" leaves the prop off. */
const layer = <Value>(name: string, property: string, values: Record<string, Value>) => {
  const found = instance.findInstance(name);
  return found?.type === "INSTANCE" ? found.getEnum(property, values) : undefined;
};
const material = layer("Material", "Material", {
  Floating: "floating",
  Frosted: "frosted",
  Glass: "glass",
  Iridescent: "iridescent",
  Metallic: "metallic",
  Translucent: "translucent",
});
const effect = layer("Background effect", "effect", {
  aurora: "aurora",
  grain: "grain",
  grid: "grid",
  "login-orbit": "login-orbit",
  mesh: "mesh",
  "milky-way": "milky-way",
  orbs: "orbs",
  platform: "platform",
  spotlight: "spotlight",
  waves: "waves",
});
const lighting = layer("Lighting", "Lighting", {
  Accent: "accent",
  Ambient: "ambient",
  Directional: "directional",
  "Edge glow": "edge",
});
const borderEffect = layer("Border effect", "Effect", {
  "Beam end": "beam",
  "Beam start": "beam",
  Gradient: "gradient",
  Reflective: "reflective",
  "Shine end": "shine",
  "Shine start": "shine",
});
const effects = figma.code`${renderProp("material", material)}${renderProp("effect", effect)}${renderProp("lighting", lighting)}${renderProp("borderEffect", borderEffect)}`;

export default {
  example:
    layout === "custom"
      ? figma.code`<Card${renderProp("type", type)} layout="custom"${effects}>${instance.getSlot("Content#3380:65")}</Card>`
      : figma.code`<Card${renderProp("type", type)}${renderProp("layout", layout)}${renderProp("showDescription", showDescription)}${renderProp("showBody", showBody)}${effects} title=${instance.getString("Title")} description=${instance.getString("Description")}>${instance.getString("Body")}</Card>`,
  id: "mydevstudio-v2-card",
  imports: ['import { Card } from "@shared/ui/card";'],
  metadata: { nestable: true },
};
