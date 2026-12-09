// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7762
// source=packages/ui/src/sections/jobs-and-career/job-listings/careers-section/CareersSection.tsx
// component=CareersSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Help prototype and test tools for public libraries.",
      id: "careers-1",
      title: "Product designer",
      url: "",
      value: "Remote · Full time",
    },
    {
      body: "Help prepare workshop materials and archive studio work.",
      id: "careers-2",
      title: "Studio intern",
      url: "",
      value: "Barcelona · Part time",
    },
  ],
  options: {
    columns: 3,
    description: "Open roles at our fictional design studio.",
    layout: "careers-openings",
  },
  renderer: "cards",
  sectionType: "careers",
  title: "Work with us",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-careers-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Careers section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-careers-section",
  imports: ['import { Careers } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
