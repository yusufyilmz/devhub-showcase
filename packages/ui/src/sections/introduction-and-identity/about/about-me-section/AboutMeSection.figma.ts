// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5626
// source=packages/ui/src/sections/introduction-and-identity/about/about-me-section/AboutMeSection.tsx
// component=AboutMeSection

import figma from "figma";

const profile = {
  about: ["I work with cultural organizations and research teams."],
  cvUrl: "/cv.pdf",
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

export default {
  example: figma.code`<AboutMe profile={${JSON.stringify(profile, null, 2)}} />`,
  id: "mydevstudio-built-in-about-me-section",
  imports: ['import { AboutMe } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
