// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=775-12541
// source=packages/ui/src/navigation/navigation-menu/NavigationMenuDestination.tsx
// component=NavigationMenuDestination

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { prominent: "prominent", quiet: "quiet" });

const link = instance.findInstance("NavigationMenuLink");
const copy = link.type === "INSTANCE" ? link.findLayers((layer) => layer.type === "TEXT") : [];
const [title, description] = copy;
const icon = instance.getInstanceSwap("Icon#775:7");

export default {
  example: figma.code`<NavigationMenuDestination${renderProp("presentation", presentation)}${renderProp("title", title?.type === "TEXT" ? title.textContent : instance.name)}${renderProp("description", description?.type === "TEXT" ? description.textContent : undefined)}${icon?.type === "INSTANCE" && icon.hasCodeConnect() ? figma.code` icon={${icon.executeTemplate().example}}` : ""} href="#" />`,
  id: "mydevstudio-v2-navigation-menu-destination",
  imports: ['import { NavigationMenuDestination } from "@shared/ui/navigation-menu";'],
  metadata: { nestable: true },
};
