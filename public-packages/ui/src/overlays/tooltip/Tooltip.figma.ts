// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2671-4837
// source=public-packages/ui/src/overlays/tooltip/Tooltip.tsx
// component=Tooltip

import figma from "figma";

import { buttonTemplate } from "../../actions/button/Button.figma.helpers";
import { legacyButtonTemplate } from "../../actions/button/ButtonLegacy.figma.helpers";
import { nestedExample } from "../../utils/nested-example.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const side =
  instance.getEnum("side", {
    bottom: "bottom",
    left: "left",
    right: "right",
    top: "top",
  }) ?? "top";
const label = instance.getString("Label");
const motion = instance.getEnum("motion", { animated: "animated", standard: "standard" });
const behavior = instance.getEnum("behavior", {
  anchored: "anchored",
  disabled: "disabled",
  "tracks pointer": "tracks pointer",
});
const arrow = instance.getEnum("arrow", { false: "false", true: "true" });
const trigger = instance.findInstance(
  motion === "animated" ? "Button / Preview" : "Save for later / icon button",
);
const triggerExample =
  trigger.type === "INSTANCE"
    ? nestedExample(trigger, buttonTemplate, {
        id: legacyButtonTemplate.id,
        render: (item) => legacyButtonTemplate.render(item, label),
      })
    : undefined;

export default {
  example: figma.code`<Tooltip${behavior === "disabled" ? " disabled" : ""}${behavior === "tracks pointer" ? " followPointer" : ""}>
  ${triggerExample ? figma.code`<TooltipTrigger asChild>${triggerExample}</TooltipTrigger>` : ""}
  <TooltipContent${renderProp("side", side)}${arrow === "false" ? " arrow={false}" : ""}>${label}</TooltipContent>
</Tooltip>`,
  id: "mydevstudio-v2-tooltip",
  imports: ['import { Tooltip, TooltipContent, TooltipTrigger } from "@mydevstudio/ui/tooltip";'],
  metadata: { nestable: true },
};
