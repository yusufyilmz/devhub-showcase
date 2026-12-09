// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-6244
// source=packages/ui/src/sections/introduction-and-identity/team/TeamLayouts.tsx
// component=TeamLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const layout = instance.getEnum("Layout", { Contributors: "contributors", Speakers: "speakers" });
const title = text("Title");
const speakers = [
  ["Selin Ata", "Urban researcher"],
  ["Marco Reyes", "Product engineer"],
  ["Ines Koroma", "Civic designer"],
  ["Tuna Berk", "Landscape architect"],
].map(([name, role], i) => ({ id: String(i), name: text(name), role: text(role) }));
const members =
  layout === "speakers"
    ? JSON.stringify(speakers, null, 2) +
      ".map((member,index)=>({...member,portrait:speakerPortraits[index]}))"
    : "contributors";
const action =
  layout === "contributors"
    ? " action={<a href={guideUrl}>{" +
      JSON.stringify(text("Read the contributing guide")) +
      "}</a>}"
    : "";

export default {
  example: figma.code`<TeamLayouts layout="${layout}" title={${JSON.stringify(title)}} members={${members}}${action} />`,
  id: "mydevstudio-catalog-team-layouts",
  imports: ['import { TeamLayouts } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
