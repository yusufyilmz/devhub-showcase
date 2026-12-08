// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6096
// source=packages/ui/src/sections/referral-section/ReferralSection.tsx
// component=ReferralSection

import figma from "figma";

const referrals = [
  {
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
];

export default {
  example: figma.code`<ReferralSection referrals={${JSON.stringify(referrals, null, 2)}} />`,
  id: "mydevstudio-built-in-referrals-section",
  imports: ['import { ReferralSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
