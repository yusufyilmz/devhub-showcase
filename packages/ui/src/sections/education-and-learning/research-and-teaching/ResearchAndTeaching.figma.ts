// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2012-1091
// source=packages/ui/src/sections/education-and-learning/research-and-teaching/ResearchTeachingSection.tsx
// component=ResearchTeachingSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Courses by term": "courses-by-term",
  "Projects and teaching": "projects-and-teaching",
});
const termIndex = layout === "courses-by-term";
const entries = instance
  .findLayers(
    (layer) =>
      layer.type === "INSTANCE" &&
      (termIndex ? ["Course 1", "Course 2"] : ["First entry", "Second entry"]).includes(layer.name),
  )
  .flatMap((entry, index) =>
    entry.type === "INSTANCE"
      ? [
          {
            details: entry.getString("Details"),
            id: `entry-${index + 1}`,
            showTerm: entry.getBoolean("Show term"),
            term: entry.getString("Term"),
            title: entry.getString("Title"),
          },
        ]
      : [],
  );
const headings = instance
  .findLayers((layer) => layer.type === "TEXT" && ["Group heading", "Heading"].includes(layer.name))
  .flatMap((layer) => (layer.type === "TEXT" ? [layer.textContent] : []));
const office = termIndex && instance.findText("Office");
const props = {
  courses: termIndex ? entries : entries.slice(2),
  layout,
  office: office && office.type === "TEXT" ? office.textContent : undefined,
  projects: termIndex ? undefined : entries.slice(0, 2),
  projectsTitle: termIndex ? undefined : headings[0],
  teachingTitle: headings[termIndex ? 0 : 1],
};

export default {
  example: figma.code`<ResearchAndTeaching {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-research-researchandteaching",
  imports: ['import { ResearchAndTeaching } from "@shared/ui/sections/education-and-learning";'],
  metadata: { nestable: true },
};
