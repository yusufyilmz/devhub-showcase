// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2411
// source=public-packages/ui/src/forms/file-upload/FileUpload.tsx
// component=FileUpload

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Disabled: "disabled",
  Empty: undefined,
  Invalid: "invalid",
  Selected: "selected",
});
const label = instance.getString("Label");
const filename = instance.getString("Filename");
const helpOrError = instance.getString("Help or error");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<FileUpload${renderProp("label", label)} name="cv"${renderProp("filename", state === "selected" ? filename : undefined)}${renderProp("disabled", state === "disabled" ? true : undefined)}${state === "invalid" ? renderProp("error", helpOrError) : renderProp("helperText", helpOrError)} />`,
  id: "mydevstudio-v2-file-upload",
  imports: ['import { FileUpload } from "@mydevstudio/ui/file-upload";'],
};
