import type { InstanceHandle } from "figma";

import { text } from "./layers";

export function menuLabel(item: InstanceHandle) {
  return item.getString("label") || text(item, "Menu Item");
}

export function menuDisabled(item: InstanceHandle) {
  return item.getEnum("State", { Default: false, default: false, diabled: true, hover: false });
}

export function menuHeading(item: InstanceHandle) {
  return item.getPropertyValue("type") === "section title";
}
