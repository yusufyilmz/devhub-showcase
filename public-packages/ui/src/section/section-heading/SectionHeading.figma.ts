// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-332
// source=public-packages/ui/src/section/section-heading/SectionHeading.tsx
// component=SectionHeading

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const id = `section-heading-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const level = instance.getEnum("level", { "1": 1, "2": 2, "3": 3 }) ?? 2;
const variants = [
  "standard",
  "display-sm",
  "display",
  "display-lg",
  "theme-accent",
  "library",
  "library-stat",
];
const authored = instance.getPropertyValue("type");
const responsiveType = typeof authored === "string" && /-(mobile|desktop|wide)$/u.test(authored);
const type = typeof authored === "string" ? authored.replace(/-(mobile|desktop|wide)$/u, "") : "";
const variant = variants.includes(type) ? type : undefined;
const layout = variant && responsiveType ? "responsive" : undefined;
const textEffect = instance.getEnum("textEffect", { glint: "glint", gradient: "gradient" });
const title = instance.getString("title");
const eyebrow = instance.getBoolean("Show eyebrow") ? instance.getString("eyebrow") : undefined;
const description = instance.getBoolean("Show description")
  ? instance.getString("description")
  : undefined;
const accent = instance.getBoolean("Show accent") ? instance.getString("accent") : undefined;
const stat = instance.getBoolean("Show stat")
  ? {
      caption: instance.getString("Stat caption"),
      description: instance.getString("Stat description"),
      label: instance.getString("Stat label"),
      value: instance.getString("Stat value"),
    }
  : undefined;
const actionSlots = [
  ["Show primary action", "Primary action"],
  ["Show secondary action", "Secondary action"],
];
const actionCode = instance.getBoolean("Show actions")
  ? actionSlots.flatMap(([visibility, layer]) => {
      if (!instance.getBoolean(visibility)) return [];
      const action = instance.findInstance(layer);
      return action.type === "INSTANCE" && action.hasCodeConnect()
        ? action.executeTemplate().example
        : [];
    })
  : [];
const actions = actionCode.length ? figma.code` actions={<>${actionCode}</>}` : undefined;

export default {
  example: figma.code`<SectionHeading${renderProp("id", id)}${renderProp("level", level)}${renderProp("variant", variant)}${renderProp("layout", layout)}${renderProp("textEffect", textEffect)}${renderProp("title", title)}${renderProp("eyebrow", eyebrow)}${renderProp("description", description)}${renderProp("accent", accent)}${stat ? figma.code` stat={${JSON.stringify(stat)}}` : undefined}${actions} />`,
  id: "mystudio-section-heading",
  imports: ['import { SectionHeading } from "@mystudio/ui/section-heading";'],
  metadata: { nestable: true },
};
