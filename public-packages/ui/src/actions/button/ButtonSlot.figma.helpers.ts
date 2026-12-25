import type figma from "figma";

import { nestedExample } from "../../__mocks__/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";
import { buttonTemplate } from "./Button.figma.helpers";
import { legacyButtonTemplate } from "./ButtonLegacy.figma.helpers";

export function renderActions(layers: figma.LayerHandle[]) {
  return renderLayers(layers, (child) =>
    nestedExample(child, buttonTemplate, legacyButtonTemplate),
  );
}

export function buttonSlot(instance: figma.InstanceHandle, name: string) {
  return renderActions(slotLayers(instance, name));
}
