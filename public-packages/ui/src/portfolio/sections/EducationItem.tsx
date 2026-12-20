import Link from "next/link";

import { RevealCard } from "../../cards/reveal-card";
import { TimelineBody, TimelineHeader, TimelineItem } from "../../collections/timeline";
import { Typography } from "../../typography/typography";
import { formatPortfolioPeriod as formatDateRange, getPortfolioCopy } from "../languages";
import { educationItemStyles } from "./education-styles";
import type { EducationItemOptions } from "./education-types";

export function EducationItem({ education, language = "en" }: EducationItemOptions) {
  const text = getPortfolioCopy(language);
  return (
    <TimelineItem>
      <TimelineHeader>
        <Typography className={educationItemStyles.element1}>
          {formatDateRange(education.startedAt, education.finishedAt, language)}
        </Typography>
      </TimelineHeader>
      <TimelineBody className={educationItemStyles.element2}>
        <RevealCard
          brief={education.description}
          className={educationItemStyles.element3}
          details={
            <>
              <p className={educationItemStyles.element5}>{education.description}</p>
              {education.institutionLink && (
                <Link
                  className={educationItemStyles.element6}
                  href={education.institutionLink}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {text.visitInstitution}
                </Link>
              )}
            </>
          }
          heading={education.institution}
          hints={{
            close: text.tapClose,
            hover: text.hoverDetails,
            keyboard: text.keyboardDetails,
            touch: text.tapDetails,
          }}
          subtitle={
            <span className={educationItemStyles.element4}>
              {education.degree} {text.inField} {education.fieldOfStudy}
            </span>
          }
        />
      </TimelineBody>
    </TimelineItem>
  );
}
