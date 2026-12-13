import figma from "figma";

const { component, module: moduleName } = figma.batch;
const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

function example() {
  if (component === "CommentItem") {
    return figma.code`<CommentItem${renderProp("author", instance.getString("Author"))}${renderProp("time", instance.getString("Time"))}${renderProp("body", instance.getString("Body"))} />`;
  }
  if (component === "CommentComposer") {
    const compact =
      instance.getEnum("Viewport", {
        Desktop: "desktop",
        Mobile: "mobile",
      }) === "mobile";
    return figma.code`<CommentComposer${renderProp("compact", compact)} />`;
  }
  if (component === "CommentReactions") {
    return figma.code`<CommentReactions onClose={() => {}} />`;
  }
  const viewport = instance.getEnum("Viewport", {
    Desktop: "desktop",
    Mobile: "mobile",
  });
  const state = instance.getEnum("State", {
    Collapsed: "ready",
    Empty: "ready",
    Error: "error",
    Expanded: "ready",
    Loading: "loading",
  });
  const expanded = instance.getEnum("State", {
    Collapsed: false,
    Empty: false,
    Error: false,
    Expanded: true,
    Loading: false,
  });
  return figma.code`<Comments${renderProp("compact", viewport === "mobile")}${renderProp("expanded", expanded)}${renderProp("state", state)} comments={[]} />`;
}

export default {
  example: example(),
  id: `mydevstudio-v2-${moduleName}`,
  imports: [`import { ${component} } from "@shared/ui/${moduleName}";`],
  metadata: { nestable: true },
};
