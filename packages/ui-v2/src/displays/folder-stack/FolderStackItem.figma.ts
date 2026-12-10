// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18423
// source=packages/ui-v2/src/displays/folder-stack/FolderStack.tsx
// component=FolderStackItem

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title#950:0");
const metadata = instance.getString("Metadata#950:5");
const active = instance.getEnum("state", {
  active: true,
  focus: false,
  hover: false,
  inactive: false,
});

export default {
  example: figma.code`<FolderStackItem active={${JSON.stringify(active)}} direction="vertical" index={0} entry={{ id: "folder", title: ${JSON.stringify(title)}, metadata: ${JSON.stringify(metadata)}, content: null }} />`,
  id: "mydevstudio-v2-folder-stack-item",
  imports: ['import { FolderStackItem } from "@shared/ui-v2/folder-stack";'],
};
