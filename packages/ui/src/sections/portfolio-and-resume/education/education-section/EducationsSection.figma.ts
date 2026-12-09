// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5772
// source=packages/ui/src/sections/portfolio-and-resume/education/education-section/EducationSection.tsx
// component=EducationsSection

import figma from "figma";

const educations = [
  {
    createdAt: "2025-06-01T12:00:00Z",
    degree: "MA",
    description: "Studied accessible design for public services.",
    fieldOfStudy: "Interaction Design",
    finishedAt: "2022-06-01",
    gpa: null,
    id: "example-education",
    institution: "North Design School",
    institutionLink: "https://example.com/design-school",
    startedAt: "2020-09-01",
    updatedAt: "2025-06-01T12:00:00Z",
  },
];

export default {
  example: figma.code`<Education educations={${JSON.stringify(educations, null, 2)}} />`,
  id: "mydevstudio-built-in-education-section",
  imports: ['import { Education } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
