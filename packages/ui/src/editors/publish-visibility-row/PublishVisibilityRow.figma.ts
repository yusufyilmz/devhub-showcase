// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=863-17203
// source=packages/ui/src/editors/publish-visibility-row/PublishVisibilityRow.tsx
// component=PublishVisibilityRow

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const changed = instance.getEnum("state", {
  changed: true,
  private: false,
  public: false,
  unlisted: false,
});
const isPublic = instance.getEnum("state", {
  changed: true,
  private: false,
  public: true,
  unlisted: true,
});
const inMenu = instance.getEnum("state", {
  changed: true,
  private: false,
  public: true,
  unlisted: false,
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}${renderProp("changed", changed)}${renderProp("isPublic", isPublic)}${renderProp("inMenu", inMenu)}`;

export default {
  example: figma.code`<PublishVisibilityRow${props} pageTitle="Home" />`,
  id: "mydevstudio-publish-visibility-row",
  imports: ['import { PublishVisibilityRow } from "@shared/ui/editors";'],
};
