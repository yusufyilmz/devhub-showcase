import type React from "react";

import { Timeline } from "../../collections/timeline";
import { PortfolioSection as Section } from "../../sections/core/PortfolioSection";
import { getPortfolioCopy } from "../languages";
import { EducationItem } from "./EducationItem";
import { educationSectionStyles } from "./education-styles";
import type { EducationsSectionProps } from "./education-types";

export const EducationsSection: React.FC<EducationsSectionProps> = ({
  educations = [],
  language = "en",
}) => {
  const text = getPortfolioCopy(language);
  return (
    <Section
      eyebrow={text.education}
      sectionId="educations"
      subtitle={text.educationSubtitle}
      title={text.education}
    >
      <div className={educationSectionStyles.element1}>
        <Timeline>
          {educations.map((education) => (
            <EducationItem education={education} key={education.id} language={language} />
          ))}
        </Timeline>
      </div>
    </Section>
  );
};
