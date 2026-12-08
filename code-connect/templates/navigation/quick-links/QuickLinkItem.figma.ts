// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4523
// source=packages/ui/src/navigation/quick-links/QuickLinks.tsx
// component=QuickLinkItem

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title") ?? "";
const description = instance.getBoolean("Show description")
  ? instance.getString("Description")
  : undefined;
const badge = instance.getBoolean("Show badge") ? instance.getInstanceSwap("Badge") : undefined;
const icon = instance.getBoolean("Show icon") ? instance.getInstanceSwap("Icon") : undefined;
const showIndicator = instance.getBoolean("Show indicator");
const indicator = showIndicator ? instance.getInstanceSwap("Indicator") : undefined;
const badgeLabel = badge?.type === "INSTANCE" ? badge.getString("Label") : undefined;
const iconProp =
  icon?.type === "INSTANCE" ? figma.code` icon={${icon.executeTemplate().example}}` : null;
const indicatorProp =
  indicator?.type === "INSTANCE"
    ? figma.code` indicator={${indicator.executeTemplate().example}}`
    : null;
const interaction = instance.getEnum("state", { disabled: true })
  ? figma.code` disabled`
  : figma.code` href="/destination"`;
const { renderProp } = figma.helpers.react;
const hiddenIndicator = showIndicator === false ? figma.code` showIndicator={false}` : null;

export default {
  example: figma.code`<QuickLinkItem${interaction}${renderProp("title", title)}${renderProp("description", description)}${renderProp("badge", badgeLabel)}${iconProp}${indicatorProp}${hiddenIndicator} />`,
  id: "mydevstudio-quick-link-item",
  imports: ['import { QuickLinkItem } from "@shared/ui/quick-links";'],
};
