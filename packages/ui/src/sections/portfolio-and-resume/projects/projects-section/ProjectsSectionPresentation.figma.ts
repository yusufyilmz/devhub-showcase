// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8728
// source=packages/ui/src/sections/portfolio-and-resume/projects/projects-section/ProjectsSection.tsx
// component=ProjectsSectionPresentation

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A dashboard that makes research easier to navigate.",
      id: "projects-1",
      imageUrl: "/examples/atlas-interface.svg",
      title: "Atlas interface",
      url: "",
    },
    {
      body: "A visual identity for a neighborhood arts festival.",
      id: "projects-2",
      imageUrl: "/examples/orbit-brand.svg",
      title: "Orbit identity",
      url: "",
    },
    {
      body: "A poster series about finding patterns in noise.",
      id: "projects-3",
      imageUrl: "/examples/signal-cover.svg",
      title: "Signal cover",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Recent work with cultural and civic organizations.",
  },
  renderer: "cards",
  sectionType: "projects",
  title: "Featured projects",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-projects-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Projects section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-projects-section",
  imports: ['import { Projects } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
