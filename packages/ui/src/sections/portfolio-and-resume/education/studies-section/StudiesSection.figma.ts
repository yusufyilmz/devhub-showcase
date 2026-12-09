// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8101
// source=packages/ui/src/sections/portfolio-and-resume/education/studies-section/StudiesSection.tsx
// component=StudiesSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Studied design research and prototyping.",
      id: "studies-1",
      period: "2020–2022",
      title: "MA in Interaction Design",
      url: "",
    },
    {
      body: "Focused on typography and editorial design.",
      id: "studies-2",
      period: "2016–2020",
      title: "BA in Graphic Design",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Formal training and continuing study.",
  },
  renderer: "timeline",
  sectionType: "studies",
  title: "Education",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-studies-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Studies section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-studies-section",
  imports: ['import { Studies } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
