// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6424
// source=packages/ui/src/sections/studio/configured-section.tsx
// component=ConfiguredSection

import figma from "figma";

const profile = {
  about: ["I work with cultural organizations and research teams."],
  education: [],
  email: "",
  experiences: [],
  github: "",
  languages: [
    {
      id: "example-language",
      language: "Spanish",
      proficiency: "Fluent",
    },
  ],
  linkedin: "",
  location: "Barcelona, Spain",
  name: "Alex Morgan",
  phone: "",
  projects: [],
  skills: {},
  summary: "I design clear, accessible tools for public-interest teams.",
  title: "Independent designer",
  website: "",
};

const section = {
  id: "languages",
  kind: "languages",
  renderer: "language-cards",
  settings: {
    visible: true,
  },
  source: {
    field: "languages",
    type: "profile",
  },
};

export default {
  example: figma.code`<ConfiguredSection profile={${JSON.stringify(profile, null, 2)}} section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-built-in-languages-section",
  imports: ['import { ConfiguredSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
