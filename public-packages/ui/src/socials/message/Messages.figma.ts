// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=712-5588
// source=public-packages/ui/src/socials/message/Messages.tsx
// component=Messages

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

const items = instance.getEnum("State", {
  Empty: false,
  Error: false,
  Loading: false,
  Open: true,
  Read: false,
  Unread: false,
})
  ? figma.code` items={[{ id: "latest", title: "Sam Lee sent you a message", time: "Just now", initials: "SL", read: true }]}`
  : figma.code``;

export default {
  example: figma.code`<Messages${renderProp("defaultOpen", isOpen)}${renderProp("state", state)}${renderProp("unreadCount", hasUnread ? 1 : 0)}${items} />`,
  id: "mydevstudio-v2-messages",
  imports: ['import { Messages } from "@mydevstudio/ui/messages";'],
  metadata: { nestable: true },
};
