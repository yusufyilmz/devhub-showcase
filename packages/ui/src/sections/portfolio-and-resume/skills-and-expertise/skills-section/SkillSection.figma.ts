// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6215
// source=packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/SkillSection.tsx
// component=SkillSection

import figma from "figma";

const instance = figma.selectedInstance;
const tags = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Tag",
);
// The approved variants keep the same four groups and Tag order at every viewport.
const groups = [
  { end: 11, start: 0, title: "Frontend" },
  { end: 22, start: 11, title: "Backend & data" },
  { end: 27, start: 22, title: "AI & integrations" },
  { end: 41, start: 27, title: "Platform & quality" },
];
const skills = Object.fromEntries(
  groups.map(({ title, start, end }) => {
    const heading = instance.findText(title);
    const type = heading?.type === "TEXT" ? heading.textContent : title;
    return [
      type,
      tags.slice(start, end).flatMap((tag, index) =>
        tag.type === "INSTANCE"
          ? [
              {
                createdAt: "2025-06-01T12:00:00Z",
                experienceYear: null,
                id: `example-skill-${start + index}`,
                name: tag.getString("Label"),
                projects: [],
                type,
                updatedAt: "2025-06-01T12:00:00Z",
              },
            ]
          : [],
      ),
    ];
  }),
);

export default {
  example: figma.code`<Skills skills={${JSON.stringify(skills, null, 2)}} />`,
  id: "mydevstudio-built-in-skills-section",
  imports: ['import { Skills } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
