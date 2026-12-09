// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7470
// source=packages/ui/src/sections/contact-and-conversion/contact-form/ContactFormSection.tsx
// component=ContactFormSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Inline inquiry": "inline",
  "Project inquiry": "contact-split",
});

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [],
  options: {
    columns: 3,
    description: "Share a brief outline of what you’re working on.",
    email: "hello@example.com",
  },
  renderer: "list",
  sectionType: "contact-form",
  title: "Tell me about your project",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-contact-form-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: {
    ...fixture.options,
    description: instance.getString("Section description"),
    layout: layout === "contact-split" ? layout : undefined,
  },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<ContactForm section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-contact-form-section",
  imports: ['import { ContactForm } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
