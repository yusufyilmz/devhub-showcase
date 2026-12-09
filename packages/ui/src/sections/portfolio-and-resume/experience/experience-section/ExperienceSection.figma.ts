// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5815
// source=packages/ui/src/sections/portfolio-and-resume/experience/experience-section/ExperienceSection.tsx
// component=ExperienceSection

import figma from "figma";

const layout = figma.selectedInstance.getEnum("Layout", {
  "Career history": "career-history",
  "Role dossier": "role-dossier",
});

const experiences = [
  {
    achievements: ["Made reference material easier to discover and share."],
    company: {
      created_at: "2025-06-01T12:00:00Z",
      id: "example-studio",
      link: "https://example.com",
      name: "Atlas Studio",
      updated_at: "2025-06-01T12:00:00Z",
    },
    companyId: "example-studio",
    createdAt: "2025-06-01T12:00:00Z",
    finishedAt: null,
    id: "example-experience",
    projects: [
      {
        company: {
          created_at: "2025-06-01T12:00:00Z",
          id: "example-studio",
          link: "https://example.com",
          name: "Atlas Studio",
          updated_at: "2025-06-01T12:00:00Z",
        },
        description: "A searchable archive for a local design studio.",
        id: "example-project",
        imageUrl: null,
        link: "https://example.com/archive",
        public: true,
        role: "Product designer",
        skills: [],
        title: "The Atlas archive",
      },
    ],
    role: "Product designer",
    startedAt: "2023-06-01",
    updatedAt: "2025-06-01T12:00:00Z",
  },
];

export default {
  example: figma.code`<Experience experiences={${JSON.stringify(experiences, null, 2)}}${layout === "career-history" ? ' layout="career-history"' : ""} />`,
  id: "mydevstudio-built-in-experience-section",
  imports: ['import { Experience } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
