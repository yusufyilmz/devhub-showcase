// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2655-2497
// source=public-packages/ui/src/cards/card/CardContent.tsx
// component=CardContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", {
  overlay: "overlay",
  split: "split",
  stacked: "stacked",
});
const size = instance.getEnum("size", {
  lg: "lg",
  md: "md",
  sm: "sm",
  xl: "xl",
});
const tone = instance.getEnum("tone", {
  media: "media",
  semantic: "semantic",
});

export default {
  example: figma.code`<CardContent${renderProp("layout", layout)}${renderProp("size", size)}${renderProp("tone", tone)}${renderProp("showDescription", instance.getBoolean("Show description"))}${renderProp("showAuthor", instance.getBoolean("Show author"))}${renderProp("showMetadata", instance.getBoolean("Show metadata"))}${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("metadata", instance.getString("Metadata"))} author={{ name: ${JSON.stringify(instance.getString("Author name"))}, subtitle: ${JSON.stringify(instance.getString("Author subtitle"))} }} />`,
  id: "mydevstudio-v2-card-content-layout",
  imports: ['import { CardContent } from "@mydevstudio/ui/card-content";'],
  metadata: { nestable: true },
};
