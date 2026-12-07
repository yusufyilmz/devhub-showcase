// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=712-5412
// source=packages/ui/src/socials/activity/Activity.tsx
// component=Notifications

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Empty: "empty",
  Error: "error",
  Loading: "loading",
  Open: "ready",
  Read: "ready",
  Unread: "ready",
});
const defaultOpen = instance.getEnum("State", {
  Empty: true,
  Error: true,
  Loading: true,
  Open: true,
  Read: false,
  Unread: false,
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}${renderProp("defaultOpen", defaultOpen)}`;

export default {
  example: figma.code`<ActivityPanel${props} kind="notifications" items={items} />`,
  id: "mydevstudio-notifications",
  imports: ['import { ActivityPanel } from "@shared/ui/socials";'],
};
