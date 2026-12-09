// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7673
// source=packages/ui/src/sections/contact-and-conversion/newsletter/NewsletterSection.tsx
// component=NewsletterSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [],
  options: {
    actionUrl: "https://example.com/newsletter",
    columns: 3,
    description: "Monthly notes on current projects and upcoming workshops.",
  },
  renderer: "list",
  sectionType: "newsletter",
  title: "Studio dispatch",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-newsletter-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Newsletter section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-newsletter-section",
  imports: ['import { Newsletter } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
