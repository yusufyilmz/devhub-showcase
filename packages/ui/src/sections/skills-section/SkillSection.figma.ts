// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6215
// source=packages/ui/src/sections/skills-section/SkillSection.tsx
// component=SkillSection

import figma from "figma";

const skills = {
  Design: [
    {
      createdAt: "2025-06-01T12:00:00Z",
      experienceYear: null,
      id: "example-skill",
      name: "Interaction design",
      projects: [],
      type: "Design",
      updatedAt: "2025-06-01T12:00:00Z",
    },
  ],
};

export default {
  example: figma.code`<SkillSection skills={${JSON.stringify(skills, null, 2)}} />`,
  id: "mydevstudio-built-in-skills-section",
  imports: ['import { SkillSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
