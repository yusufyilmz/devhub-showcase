// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4081
// source=packages/ui-v2/src/overlays/segmented-control/SegmentedControl.tsx
// component=SegmentedControl

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const selected =
  instance.getEnum("selected", { all: "all", drafts: "drafts", published: "published" }) ?? "all";

export default {
  example: figma.code`<SegmentedControl${renderProp("aria-label", "Show")}${renderProp("defaultValue", selected)} options={[{ value: "all", label: "All" }, { value: "drafts", label: "Drafts" }, { value: "published", label: "Published" }]} />`,
  id: "mydevstudio-v2-segmented-control",
  imports: ['import { SegmentedControl } from "@shared/ui-v2/segmented-control";'],
  metadata: { nestable: false },
};
