// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5240
// source=packages/ui/src/sections/introduction-and-identity/hero/about-hero-section/AboutHeroSection.tsx
// component=AboutHeroSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [],
  options: {
    columns: 3,
    description: "Independent designer and illustrator based in Barcelona.",
    layout: "about-hero-split",
    mediaUrl: "/examples/form-study.svg",
  },
  renderer: "list",
  sectionType: "about-hero",
  title: "Meet Alex Morgan",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-about-hero-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<AboutHero section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-about-hero-section",
  imports: ['import { AboutHero } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
