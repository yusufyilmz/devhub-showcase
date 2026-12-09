// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-5717
// source=packages/ui/src/sections/portfolio-and-resume/case-study/CaseStudySection.tsx
// component=CaseStudySection

import figma from "figma";

const instance = figma.selectedInstance;
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });
function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : "";
}
const props = {
  chapters: [
    {
      body: text(
        "People asked for a nicer walk, but every map treated a walk as a delay to shorten.",
      ),
      id: "chapter-1",
      title: text("The challenge"),
    },
    {
      body: text(
        "We walked the routes ourselves, noted shade, noise and benches, then tested three ways of showing them.",
      ),
      id: "chapter-2",
      title: text("The process"),
    },
    {
      body: text(
        "A calm single map, one suggestion at a time, with the reason written underneath.",
      ),
      id: "chapter-3",
      title: text("What came out"),
    },
  ],
  description: text("A map that suggests the pleasant way, not only the fast one."),
  eyebrow: text("App · 2026"),
  facts: [
    { id: "role", label: text("Role"), value: text("Design and front end") },
    { id: "team", label: text("Team"), value: text("Two people") },
    { id: "length", label: text("Length"), value: text("Fourteen weeks") },
    { id: "status", label: text("Status"), value: text("Concept study") },
  ],
  title: text("Wayfinder, a walking companion"),
};

export default {
  example: figma.code`<CaseStudy {...${JSON.stringify(props, null, 2)}} artwork={projectArtwork} />`,
  id: "mydevstudio-catalog-case-study",
  imports: ['import { CaseStudy } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
