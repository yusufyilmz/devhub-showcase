// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8157
// source=packages/ui/src/sections/portfolio-and-resume/experience/work-experience-section/WorkExperienceSection.tsx
// component=WorkExperienceSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Led the redesign of a public research archive.",
      id: "work-experience-1",
      period: "2024–Present",
      title: "Design lead · Atlas Lab",
      url: "",
    },
    {
      body: "Prototyped tools for local library teams.",
      id: "work-experience-2",
      period: "2021–2024",
      title: "Product designer · Civic Works",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Recent roles in design and research.",
  },
  renderer: "timeline",
  sectionType: "work-experience",
  title: "Work experience",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-work-experience-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<WorkExperience section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-work-experience-section",
  imports: ['import { WorkExperience } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
