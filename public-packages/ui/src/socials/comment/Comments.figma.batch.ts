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
    return figma.code`<CommentReactions reactions={[{id:"alex", name:"Alex Rivera", initials:"AR", kind:"like"}]} onClose={closeReactions} />`;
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
  const comments = instance.getEnum("State", {
    Collapsed: true,
    Empty: false,
    Error: false,
    Expanded: true,
    Loading: false,
  })
    ? figma.code` comments={[
      { id: "alex", author: "Alex Rivera", time: "3h ago", body: "The layout feels clearer.", replies: [
        { id: "sam", author: "Sam Lee", time: "2h ago", body: "The navigation works well too." }
      ] },
      { id: "jordan", author: "Jordan Kim", time: "1h ago", body: "I like the mobile layout." }
    ]}`
    : figma.code``;
  return figma.code`<Comments${renderProp("compact", viewport === "mobile")}${renderProp("defaultExpanded", expanded)}${renderProp("state", state)}${comments} />`;
}

export default {
  example: example(),
  id: `mydevstudio-v2-${moduleName}`,
  imports: [`import { ${component} } from "@mydevstudio/ui/${moduleName}";`],
  metadata: { nestable: true },
};
