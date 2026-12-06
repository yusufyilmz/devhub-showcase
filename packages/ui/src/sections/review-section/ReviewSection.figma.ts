// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6139
// source=packages/ui/src/sections/review-section/ReviewSection.tsx
// component=ReviewSection

import figma from "figma";

// Supply the owner-authorized review handler from the application.
const reviews = [
  {
    comment: null,
    createdAt: "2025-06-01T12:00:00Z",
    id: "example-review",
    referral: {
      contactInfo: null,
      createdAt: "2025-06-01T12:00:00Z",
      feedback: "Alex made the archive easier for our team to use.",
      id: "example-referral",
      name: "Morgan Lee",
      recommendation: null,
      relationship: "Project collaborator",
      sessionId: "example-session",
      updatedAt: "2025-06-01T12:00:00Z",
    },
    referralId: "example-referral",
    state: "PENDING",
    updatedAt: "2025-06-01T12:00:00Z",
  },
];

export default {
  example: figma.code`<ReviewSection reviews={${JSON.stringify(reviews, null, 2)}} handleReview={handleReview} />`,
  id: "mydevstudio-built-in-reviews-section",
  imports: ['import { ReviewSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
