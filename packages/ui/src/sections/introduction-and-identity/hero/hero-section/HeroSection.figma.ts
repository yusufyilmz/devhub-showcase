// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5309
// source=packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroSection.tsx
// component=HeroSection

import figma from "figma";

const instance = figma.selectedInstance;
const cinematic = instance.getEnum("Background", { Default: false, "Video or GIF": true });
const maxWidth = instance.getEnum("Viewport", { "375": 375, "768": 768, "1440": 1440 });

const section = {
  id: `custom-hero-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items: [],
  options: {
    alignment: "center",
    columns: 3,
    description: instance.getString("Section description"),
    // The Figma cinematic layer is a poster mockup. Set options.background with real media in code.
    layout: cinematic ? "hero-cinematic" : "hero-centered",
    mediaUrl: cinematic ? undefined : "/examples/atlas-interface.svg",
  },
  renderer: "list",
  sectionType: "hero",
  title: instance.getString("Section title"),
  visible: true,
};

export default {
  // Viewport sets the example container size. Hero responds to its available width.
  example: figma.code`
    <div style={{ maxWidth: ${maxWidth} }}>
      <Hero section={${JSON.stringify(section, null, 2)}} />
    </div>
  `,
  id: "mydevstudio-hero-section",
  imports: ['import { Hero } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
