// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=712-5412
// source=packages/ui-v2/src/socials/notifications/Notifications.tsx
// component=Notifications

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const isOpen =
  instance.getEnum("State", {
    Empty: "yes",
    Error: "yes",
    Loading: "yes",
    Open: "yes",
    Read: "no",
    Unread: "no",
  }) === "yes";
const hasUnread =
  instance.getEnum("State", {
    Empty: "no",
    Error: "no",
    Loading: "no",
    Open: "no",
    Read: "no",
    Unread: "yes",
  }) === "yes";
const state = instance.getEnum("State", {
  Empty: "ready",
  Error: "error",
  Loading: "loading",
  Open: "ready",
  Read: "ready",
  Unread: "ready",
});

export default {
  example: figma.code`<Notifications${renderProp("defaultOpen", isOpen)}${renderProp("state", state)}${renderProp("unreadCount", hasUnread ? 1 : 0)} />`,
  id: "mydevstudio-v2-notifications",
  imports: ['import { Notifications } from "@shared/ui-v2/notifications";'],
  metadata: { nestable: true },
};
