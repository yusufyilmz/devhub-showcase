// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=228-3091
// source=public-packages/ui/src/overlays/drawer/Drawer.tsx
// component=DrawerContent

import figma from "figma";

import { buttonTemplate } from "../../actions/button/Button.figma.helpers";
import { legacyButtonTemplate } from "../../actions/button/ButtonLegacy.figma.helpers";
import { nestedExample } from "../../utils/nested-example.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const direction =
  instance.getEnum("direction", {
    bottom: "bottom",
    left: "left",
    right: "right",
    top: "top",
  }) ?? "bottom";
const title = instance.getString("Title");
const description = instance.getString("Description");
const presentation = instance.getEnum("presentation", { drawer: "drawer", sheet: "sheet" });
const state = instance.getEnum("state", { closed: "closed", open: "open" });
const showCloseButton = instance.getBoolean("Show close button");
const isSheet = presentation === "sheet";
const trigger = instance.findInstance(isSheet ? "Button / Open sheet" : "Button / Open drawer");
const action = instance.findInstance(isSheet ? "Button / Apply" : "Button / Done");
const triggerExample =
  trigger.type === "INSTANCE"
    ? nestedExample(trigger, buttonTemplate, legacyButtonTemplate)
    : undefined;
const actionExample =
  action.type === "INSTANCE"
    ? nestedExample(action, buttonTemplate, legacyButtonTemplate)
    : undefined;

export default {
  example: isSheet
    ? figma.code`<Sheet${state === "open" ? " defaultOpen" : ""}>
  ${triggerExample ? figma.code`<SheetTrigger asChild>${triggerExample}</SheetTrigger>` : ""}
  <SheetContent${renderProp("side", direction)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showCloseButton", showCloseButton)}${actionExample ? figma.code` actions={<SheetClose asChild>${actionExample}</SheetClose>}` : ""} />
</Sheet>`
    : figma.code`<Drawer${renderProp("direction", direction)}${state === "open" ? " defaultOpen" : ""}>
  ${triggerExample ? figma.code`<DrawerTrigger asChild>${triggerExample}</DrawerTrigger>` : ""}
  <DrawerContent${renderProp("direction", direction)}${renderProp("title", title)}${renderProp("description", description)}${actionExample ? figma.code` actions={<DrawerClose asChild>${actionExample}</DrawerClose>}` : ""} />
</Drawer>`,
  id: "mydevstudio-v2-drawer",
  imports: isSheet
    ? ['import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@mydevstudio/ui/drawer";']
    : [
        'import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@mydevstudio/ui/drawer";',
      ],
  metadata: { nestable: true },
};
