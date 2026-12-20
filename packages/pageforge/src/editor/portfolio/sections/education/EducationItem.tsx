import Link from "next/link";

import { formatPortfolioPeriod as formatDateRange, getPortfolioCopy } from "@internal/types";
import { RevealCard } from "@mydevstudio/ui/reveal-card";
import { TimelineBody, TimelineHeader, TimelineItem } from "@mydevstudio/ui/timeline";
import { Typography } from "@mydevstudio/ui/typography";

import { educationItemStyles } from "./styles";
import type { EducationItemOptions } from "./types";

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
