import type React from "react";

import { getPortfolioCopy } from "@internal/types";

import { Section } from "../frame/Section";
import { ReferralItem } from "./ReferralItem";
import { referralSectionStyles } from "./styles";
import type { ReferralSectionProps } from "./types";

export const ReferralSection: React.FC<ReferralSectionProps> = ({ referrals, language = "en" }) => {
  const text = getPortfolioCopy(language);
  if (!referrals.length) return null;
  return (
    <Section
      className={referralSectionStyles.section}
      eyebrow=""
      sectionId="referrals"
      subtitle={text.testimonialsSubtitle}
      title={text.testimonials}
    >
      <ul className={referralSectionStyles.grid}>
        {referrals.map((referral) => (
          <li className="min-w-0 only:max-w-3xl" key={referral.id}>
            <ReferralItem referral={referral} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
