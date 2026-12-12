// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5420
// source=packages/ui/src/socials/activity-item/ActivityItem.tsx
// component=ActivityItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  Read: "read",
  Unread: "unread",
});

export default {
  example: figma.code`<ActivityItem${renderProp("state", state)}${renderProp("title", instance.getString("Title#709:21"))}${renderProp("time", instance.getString("Time#709:24"))} />`,
  id: "mydevstudio-v2-activity-item",
  imports: ['import { ActivityItem } from "@shared/ui/activity-item";'],
  metadata: { nestable: true },
};
