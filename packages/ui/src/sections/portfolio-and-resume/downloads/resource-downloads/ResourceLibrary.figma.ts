// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-4430
// source=packages/ui/src/sections/portfolio-and-resume/downloads/resource-downloads/ResourceDownloads.tsx
// component=ResourceDownloads

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const resources = ["brief", "guide", "checklist"].map((id, index) => ({
  action: { label: text("Label", index) },
  description: text("Description", index + 1),
  id,
  metadata: text("File metadata", index).split(" · "),
  title: text("File title", index),
}));
const props = {
  description: text("Description"),
  eyebrow: text("Eyebrow"),
  note: instance.getString("Resource note"),
  title: text("Title"),
};

export default {
  example: figma.code`<ResourceLibrary {...${JSON.stringify(props, null, 2)}} resources={${JSON.stringify(resources, null, 2)}.map(resource => ({ ...resource, action: { ...resource.action, href: downloadUrls[resource.id] } }))} />`,
  id: "mydevstudio-catalog-resource-library",
  imports: ['import { ResourceLibrary } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
