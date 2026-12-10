// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=863-17203
// source=packages/ui-v2/src/editors/publish-visibility-row/PublishVisibilityRow.tsx
// component=PublishVisibilityRow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const state = instance.getEnum("state", {
  changed: "changed",
  private: "private",
  public: "public",
  unlisted: "unlisted",
});
const flags =
  state === "changed"
    ? " changed isPublic={isPublic} inMenu={inMenu}"
    : ` isPublic={${state !== "private"}} inMenu={${state === "public"}}`;

export default {
  example: figma.code`<PublishVisibilityRow${renderProp("layout", layout)}${renderProp("pageTitle", instance.getString("Page title"))}${renderProp("description", instance.getString("Description"))}${flags} onInMenuChange={setInMenu} onPublicChange={setPublic} />`,
  id: "mydevstudio-v2-publish-visibility-row",
  imports: ['import { PublishVisibilityRow } from "@shared/ui-v2/publish-visibility-row";'],
};
