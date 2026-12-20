// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2521
// source=public-packages/ui/src/navigation/tabs/Tabs.tsx
// component=Tabs

import figma from "figma";

import { cardTemplate } from "../../cards/card/Card.figma.helpers";
import { withTemplate } from "../../utils/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;
const type = instance.getEnum("Type", { default: undefined, line: "line" });
const orientation = instance.getEnum("orientation", {
  horizontal: undefined,
  vertical: "vertical",
});
const value = instance.getEnum("value", {
  account: "account",
  Product: "product",
  Research: "research",
  Systems: "systems",
  security: "security",
});
const { renderProp } = figma.helpers.react;

function workAreas() {
  const triggers = renderLayers(slotLayers(instance, "Tabs"), (tab) => {
    if (tab.hasCodeConnect()) return tab.executeTemplate().example;
    const text = tab.children.find((layer) => layer.type === "TEXT");
    const label = text?.textContent ?? tab.name;
    return figma.code`<TabsTrigger${renderProp("value", tab.name.toLowerCase())}>{${JSON.stringify(label)}}</TabsTrigger>`
      .sections;
  });
  const panel = renderLayers(slotLayers(instance, "Panel"), withTemplate(cardTemplate));
  return figma.code`<Tabs${renderProp("defaultValue", value)}${renderProp("orientation", orientation)}>
  <TabsList aria-label="Work areas"${renderProp("variant", type)}>${triggers}</TabsList>
  <TabsContent${renderProp("value", value)}>${panel}</TabsContent>
</Tabs>`;
}

export default {
  example:
    value !== "account" && value !== "security"
      ? workAreas()
      : figma.code`<Tabs defaultValue="${value}"${renderProp("orientation", orientation)}>
  <TabsList aria-label="Settings sections"${renderProp("variant", type)}>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger disabled value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Update your profile and preferences.</TabsContent>
  <TabsContent value="security">Manage your password and sign-in.</TabsContent>
</Tabs>`,
  id: "mydevstudio-v2-tabs",
  imports: ['import { Tabs, TabsContent, TabsList, TabsTrigger } from "@mydevstudio/ui/tabs";'],
};
