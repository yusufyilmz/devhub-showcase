// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-6423
// source=packages/ui/src/sections/portfolio-and-resume/projects/ProjectsLayouts.tsx
// component=ProjectsLayouts

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const layout = instance.getEnum("Layout", {
  "Case index": "case-index",
  "Featured and asymmetric": "featured-and-asymmetric",
});
const selected =
  layout === "case-index"
    ? [
        ["Harbor Coffee", "Identity, packaging · 2026"],
        ["Late Hour Radio", "Campaign system · 2025"],
        ["Paper Kite", "Product design · 2025"],
        ["City Kitchen Week", "Wayfinding, print · 2024"],
      ]
    : [
        ["Wayfinder, a walking companion", "App · 2026"],
        ["Night Programme", "Print · 2025"],
        ["Ledger for small studios", "Web · 2025"],
        ["Corner Press", "Identity · 2024"],
      ];
const projects = selected.map(([title, detail], i) => ({
  detail: text(detail),
  id: String(i),
  title: text(title),
}));
const props = { description: text("Description"), layout, title: text("Title") };

export default {
  example: figma.code`<ProjectsLayouts {...${JSON.stringify(props, null, 2)}} projects={${JSON.stringify(projects, null, 2)}.map((project,index)=>({...project,artwork:projectArtworks[index]}))} />`,
  id: "mydevstudio-catalog-projects-layouts",
  imports: ['import { ProjectsLayouts } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
