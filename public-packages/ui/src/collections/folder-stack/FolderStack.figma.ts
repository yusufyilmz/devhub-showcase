// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18436
// source=public-packages/ui/src/collections/folder-stack/FolderStack.tsx
// component=FolderStack

import figma from "figma";

const instance = figma.selectedInstance;
const direction = instance.getEnum("direction", {
  horizontal: "horizontal",
  vertical: "vertical",
});

export default {
  example: figma.code`<FolderStack direction=${JSON.stringify(direction)} label="Project folders" resetLabel="Reset order" entries={[{ id: "signs", title: "Sign designs", metadata: "May 2025", content: <p>Sign designs</p> }, { id: "reading", title: "Reading room plans", metadata: "June 2025", content: <p>Reading room plans</p> }]} />`,
  id: "mydevstudio-v2-folder-stack",
  imports: ['import { FolderStack } from "@mydevstudio/ui/folder-stack";'],
};
