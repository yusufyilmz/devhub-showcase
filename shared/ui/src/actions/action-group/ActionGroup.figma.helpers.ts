import figma from "figma";

import { nestedExample } from "../../utils/nested-example.figma.helpers";
import { buttonTemplate } from "../button/Button.figma.helpers";
import { legacyButtonTemplate } from "../button/ButtonLegacy.figma.helpers";

export const actionGroupTemplate = {
  id: "mydevstudio-v2-action-group",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
    const composition = instance.getEnum("Composition", { Pair: "pair", Slot: "slot" });
    const swap = (name: string) => {
      const handle = instance.getInstanceSwap(name);
      return handle?.type === "INSTANCE"
        ? nestedExample(handle, buttonTemplate, legacyButtonTemplate)
        : undefined;
    };
    const primary = composition === "pair" ? swap("Primary action") : undefined;
    const secondary =
      composition === "pair" && instance.getBoolean("Show secondary")
        ? swap("Secondary action")
        : undefined;
    const slot = composition === "slot" ? instance.getSlot("Items") : undefined;
    const items =
      composition === "pair"
        ? figma.code`${primary}${secondary}`
        : slot?.connectedInstances?.length
          ? slot.connectedInstances.flatMap((item) =>
              nestedExample(item, buttonTemplate, legacyButtonTemplate),
            )
          : slot;

    return {
      example: figma.code`<ActionGroup${renderProp("aria-label", "Project actions")}${renderProp("layout", layout)}>${items}</ActionGroup>`,
      imports: ['import { ActionGroup } from "@mydevstudio/ui/action-group";'],
      metadata: { nestable: true },
    };
  },
};
