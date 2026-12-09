// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2521
// source=packages/ui/src/forms/tabs/tabs.tsx
// component=Tabs

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("variant", { default: "default", line: "line" });
const orientation = instance.getEnum("orientation", {
  horizontal: "horizontal",
  vertical: "vertical",
});
const value = instance.getEnum("value", { account: "account", security: "security" });
const { renderProp } = figma.helpers.react;

function triggerLabel(slot: string, fallback: string) {
  const trigger = instance.findInstance(`shadcn / TabsTrigger · ${slot}`);
  const layer =
    trigger.type === "INSTANCE"
      ? trigger.findText(
          trigger.getPropertyValue("state") === "selected" ? "Selected" : "Unselected",
        )
      : undefined;
  return layer?.type === "TEXT" ? layer.textContent : fallback;
}

function panelText(tab: string, layerName: string, fallback: string) {
  const layer = instance.findText(layerName);
  return value === tab && layer.type === "TEXT" ? layer.textContent : fallback;
}

const account = triggerLabel(value === "account" ? "active" : "inactive", "Account");
const security = triggerLabel(value === "security" ? "active" : "inactive", "Security");
const billing = triggerLabel("disabled", "Billing");

export default {
  example: figma.code`
    <Tabs${renderProp("defaultValue", value)}${renderProp("orientation", orientation)}>
      <TabsList${renderProp("variant", variant)}>
        <TabsTrigger value="account">{${JSON.stringify(account)}}</TabsTrigger>
        <TabsTrigger value="security">{${JSON.stringify(security)}}</TabsTrigger>
        <TabsTrigger disabled value="billing">{${JSON.stringify(billing)}}</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p>{${JSON.stringify(panelText("account", "Panel heading", "Account settings"))}}</p>
        <p>{${JSON.stringify(panelText("account", "Panel copy", "Update your profile and preferences."))}}</p>
      </TabsContent>
      <TabsContent value="security">
        <p>{${JSON.stringify(panelText("security", "Panel heading", "Security settings"))}}</p>
        <p>{${JSON.stringify(panelText("security", "Panel copy", "Manage your password and sign-in."))}}</p>
      </TabsContent>
    </Tabs>
  `,
  id: "mydevstudio-tabs",
  imports: ['import { Tabs, TabsContent, TabsList, TabsTrigger } from "@shared/ui/tabs";'],
};
