// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4081
// source=packages/ui/src/actions/segmented-control/SegmentedControl.tsx
// component=SegmentedControl

import figma from "figma";

const selected = figma.selectedInstance.getEnum("selected", {
  all: "all",
  drafts: "drafts",
  published: "published",
});

export default {
  example: figma.code`<SegmentedControl
  buttons={[
    { label: "All", value: "all" },
    { label: "Drafts", value: "drafts" },
    { label: "Published", value: "published" },
  ]}
  defaultSelected={${JSON.stringify(selected ?? "all")}}
  onToggle={handleFilterChange}
/>`,
  id: "mydevstudio-overlays-segmented-control",
  imports: ['import { SegmentedControl } from "@shared/ui/segmented-control";'],
};
