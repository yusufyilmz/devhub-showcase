// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-27495
// source=packages/ui-v2/src/editors/media-picker/MediaPicker.tsx
// component=MediaPicker

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  "Browse assets": "browse",
  Empty: "empty",
  Images: "images",
  "Needs approval": "needs-approval",
});

export default {
  example: figma.code`<MediaPicker${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("state", state)} items={assets} selected={selectedAsset} onSelect={selectAsset} onUpload={openUpload} onBrowse={openLibrary} />`,
  id: "mydevstudio-v2-media-picker",
  imports: ['import { MediaPicker } from "@shared/ui-v2/media-picker";'],
};
