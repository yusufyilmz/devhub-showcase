// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7906
// source=packages/ui/src/sections/contact-and-conversion/social-links/SocialLinksSection.tsx
// component=SocialLinksSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Case studies and selected commissions.",
      id: "social-links-1",
      title: "Portfolio",
      url: "https://example.com/portfolio",
    },
    {
      body: "Notes on the design process.",
      id: "social-links-2",
      title: "Journal",
      url: "https://example.com/journal",
    },
  ],
  options: {
    columns: 3,
    description: "Follow new work and studio updates.",
  },
  renderer: "cards",
  sectionType: "social-links",
  title: "Find me online",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-social-links-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<SocialLinks section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-social-links-section",
  imports: ['import { SocialLinks } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
