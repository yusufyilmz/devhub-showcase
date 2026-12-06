// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-410
// source=packages/ui/src/sections/section/section-frame.tsx
// component=SectionFrame

import figma from "figma";

const instance = figma.selectedInstance;
const surface = instance.getEnum("surface", { card: "card", muted: "muted", plain: "plain" });
const width = instance.getEnum("width", {
  bleed: "bleed",
  contained: "contained",
  reading: "reading",
});
const { renderProp } = figma.helpers.react;
const backgroundEffect = instance.getBoolean("Glow") ? "glow" : undefined;
const heading = instance.getBoolean("Show heading")
  ? instance.getInstanceSwap("heading")
  : undefined;
const content = instance.getInstanceSwap("children");

const title = heading?.type === "INSTANCE" ? heading.findText("Title") : undefined;
const usesSectionHeading = heading?.type === "INSTANCE" && title?.type === "TEXT";
const headingCode =
  heading?.type === "INSTANCE"
    ? usesSectionHeading
      ? renderSectionHeading(heading, title.textContent)
      : heading.executeTemplate().example
    : null;

function renderSectionHeading(heading: typeof instance, title: string) {
  const level = heading.getEnum("level", { "1": 1, "2": 2, "3": 3 }) ?? 2;
  const variant =
    heading.getEnum("variant", {
      display: "display",
      "display-lg": "display-lg",
      "display-sm": "display-sm",
      standard: "standard",
    }) ?? "standard";
  const eyebrow = heading.getBoolean("Show eyebrow") ? heading.getString("eyebrow") : undefined;
  const description = heading.getBoolean("Show description")
    ? heading.getString("description")
    : undefined;
  const id = `section-heading-${heading.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  return figma.code`<SectionHeading${renderProp("id", id)}${renderProp("level", level)}${renderProp("variant", variant)}${renderProp("title", title)}${renderProp("eyebrow", eyebrow)}${renderProp("description", description)} />`;
}

const example = content?.type === "INSTANCE" ? content.findText("Example children") : undefined;
const children =
  example?.type === "TEXT"
    ? figma.code`<p>{${JSON.stringify(example.textContent)}}</p>`
    : content?.type === "INSTANCE"
      ? content.executeTemplate().example
      : null;

export default {
  example: figma.code`<SectionFrame${renderProp("surface", surface)}${renderProp("width", width)}${renderProp("backgroundEffect", backgroundEffect)}${
    headingCode ? figma.code` heading={${headingCode}}` : null
  }>
  ${children}
</SectionFrame>`,
  id: "mydevstudio-section-frame",
  imports: [
    usesSectionHeading
      ? 'import { SectionFrame, SectionHeading } from "@shared/ui/sections";'
      : 'import { SectionFrame } from "@shared/ui/sections";',
  ],
};
