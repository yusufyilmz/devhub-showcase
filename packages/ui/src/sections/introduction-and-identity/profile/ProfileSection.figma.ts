// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5374
// source=packages/ui/src/sections/introduction-and-identity/profile/ProfileSection.tsx
// component=ProfileSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Independent designer specializing in research and editorial systems.",
      id: "profile-1",
      title: "Alex Morgan",
      url: "",
      value: "Barcelona, Spain",
    },
  ],
  options: {
    columns: 1,
    description: "About the person behind the portfolio.",
  },
  renderer: "cards",
  sectionType: "profile",
  title: "Designer profile",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
    value: instance.getString("Item 1 value"),
  },
];

const section = {
  ...fixture,
  id: `custom-profile-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Profile section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-profile-section",
  imports: ['import { Profile } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
