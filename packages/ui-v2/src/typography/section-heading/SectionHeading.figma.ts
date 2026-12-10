// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-332
// source=packages/ui-v2/src/typography/section-heading/SectionHeading.tsx
// component=SectionHeading

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const id = `section-heading-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const level = instance.getEnum("level", { "1": 1, "2": 2, "3": 3 }) ?? 2;
const authored = String(instance.getPropertyValue("type"));
const variant = authored.replace(/-(mobile|desktop|wide)$/u, "");
const layout = variant === authored ? undefined : "responsive";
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
const primary = instance.getBoolean("Show primary action")
  ? instance.findInstance("Primary action")
  : undefined;
const secondary = instance.getBoolean("Show secondary action")
  ? instance.findInstance("Secondary action")
  : undefined;
const primaryCode = primary?.type === "INSTANCE" ? primary.executeTemplate().example : undefined;
const secondaryCode =
  secondary?.type === "INSTANCE" ? secondary.executeTemplate().example : undefined;
const actions =
  instance.getBoolean("Show actions") && (primaryCode || secondaryCode)
    ? figma.code` actions={<>${primaryCode}${secondaryCode}</>}`
    : undefined;

export default {
  example: figma.code`<SectionHeading${renderProp("id", id)}${renderProp("level", level)}${renderProp("variant", variant)}${renderProp("layout", layout)}${renderProp("title", title)}${renderProp("eyebrow", eyebrow)}${renderProp("description", description)}${renderProp("accent", accent)}${stat ? figma.code` stat={${JSON.stringify(stat)}}` : undefined}${actions} />`,
  id: "mydevstudio-section-heading",
  imports: ['import { SectionHeading } from "@shared/ui-v2/section-heading";'],
  metadata: { nestable: true },
};
