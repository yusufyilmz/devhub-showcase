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

export default {
  example: figma.code`<Tabs defaultValue="${value}"${renderProp("orientation", orientation)}><TabsList${renderProp("variant", variant)}><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="security">Security</TabsTrigger></TabsList><TabsContent value="account">…</TabsContent><TabsContent value="security">…</TabsContent></Tabs>`,
  id: "mydevstudio-tabs",
  imports: ['import { Tabs, TabsContent, TabsList, TabsTrigger } from "@shared/ui/tabs";'],
};
