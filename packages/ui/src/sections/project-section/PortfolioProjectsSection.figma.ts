// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6041
// source=packages/ui/src/sections/project-section/ProjectsSection.tsx
// component=ProjectsSection

import figma from "figma";

const projects = [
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
];

export default {
  example: figma.code`<PortfolioProjectsSection projects={${JSON.stringify(projects, null, 2)}} />`,
  id: "mydevstudio-built-in-portfolio-projects-section",
  imports: ['import { PortfolioProjectsSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
