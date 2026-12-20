import figma from "figma";

const { component, module: moduleName } = figma.batch;
const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

function example() {
  if (component === "ActivityItemLoading") {
    return figma.code`<ActivityItemLoading />`;
  }
  const state = instance.getEnum("State", {
    New: "unread",
    Read: "read",
    Unread: "unread",
  });
  const isNew = instance.getEnum("State", {
    New: true,
    Read: false,
    Unread: false,
  });
  return figma.code`<ActivityItem${renderProp("state", state)}${renderProp("isNew", isNew)}${renderProp("title", instance.getString("Title"))}${renderProp("time", instance.getString("Time"))} />`;
}

export default {
  example: example(),
  id: `mydevstudio-v2-${moduleName}`,
  imports: [`import { ${component} } from "@mydevstudio/ui/${moduleName}";`],
  metadata: { nestable: true },
};
