// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6360
// source=packages/ui/src/sections/introduction-and-identity/summary/SummarySection.tsx
// component=SummarySection

import figma from "figma";

const profile = {
  about: ["I work with cultural organizations and research teams."],
  cvUrl: "/cv.pdf",
  education: [],
  email: "hello@example.com",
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
  projects: [
    {
      company: "Atlas Studio",
      description: "A searchable archive for a local design studio.",
      experienceId: null,
      id: "example-project",
      name: "The Atlas archive",
      public: true,
      skills: [],
      sourceUrl: null,
      url: "https://example.com/archive",
    },
  ],
  skills: {},
  summary: "I design clear, accessible tools for public-interest teams.",
  title: "Independent designer",
  website: "",
};

export default {
  example: figma.code`<Summary featured profile={${JSON.stringify(profile, null, 2)}} />`,
  id: "mydevstudio-built-in-summary-section",
  imports: ['import { Summary } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
