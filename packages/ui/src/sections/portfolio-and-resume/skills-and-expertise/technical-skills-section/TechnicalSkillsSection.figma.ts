// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8128
// source=packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSection.tsx
// component=TechnicalSkillsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Typed prototypes and interactive examples.",
      id: "technical-skills-1",
      title: "TypeScript",
      url: "",
    },
    {
      body: "Keyboard and screen reader checks.",
      id: "technical-skills-2",
      title: "Accessibility",
      url: "",
    },
    {
      body: "Charts for editorial and research projects.",
      id: "technical-skills-3",
      title: "Data visualization",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "The methods and technologies I use in projects.",
  },
  renderer: "cards",
  sectionType: "technical-skills",
  title: "Tools and skills",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-technical-skills-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<TechnicalSkills section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-technical-skills-section",
  imports: ['import { TechnicalSkills } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
