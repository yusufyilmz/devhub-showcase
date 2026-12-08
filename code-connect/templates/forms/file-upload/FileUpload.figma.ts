// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2411
// source=packages/ui/src/forms/file-upload/FileUpload.tsx
// component=FileUpload

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("State");
const label = instance.getString("Label");
const filename = instance.getString("Filename");
const message = instance.getString("Help or error");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<FileUpload${renderProp("label", label)}${renderProp(state === "Selected" || state === "Invalid" ? "filename" : "emptyLabel", filename)}${renderProp(state === "Invalid" ? "error" : "helperText", message)}${renderProp("disabled", state === "Disabled" || undefined)} />`,
  id: "mydevstudio-file-upload",
  imports: ['import { FileUpload } from "@shared/ui/file-upload";'],
};
