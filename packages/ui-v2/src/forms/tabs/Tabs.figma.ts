// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2521
// source=packages/ui-v2/src/forms/tabs/Tabs.tsx
// component=Tabs

import figma from "figma";

const instance = figma.selectedInstance;
const type = instance.getEnum("Type", { default: undefined, line: "line" });
const orientation = instance.getEnum("orientation", {
  horizontal: undefined,
  vertical: "vertical",
});
const value = instance.getEnum("value", { account: "account", security: "security" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Tabs defaultValue="${value}"${renderProp("orientation", orientation)}>
  <TabsList aria-label="Settings sections"${renderProp("variant", type)}>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger disabled value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Update your profile and preferences.</TabsContent>
  <TabsContent value="security">Manage your password and sign-in.</TabsContent>
</Tabs>`,
  id: "mydevstudio-v2-tabs",
  imports: ['import { Tabs, TabsContent, TabsList, TabsTrigger } from "@shared/ui-v2/tabs";'],
};
