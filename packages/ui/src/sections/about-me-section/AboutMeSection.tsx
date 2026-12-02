import { copy, profile as fallback, getPortfolioCopy } from "@shared/config";

import { Button } from "../../buttons";
import { PdfIcon, Typography } from "../../display";
import { Section } from "../../layout";
import { SocialLinks } from "../social-links-section/SocialLinks";
import { aboutMeSectionStyles } from "./styles";
import type { AboutMeSectionOptions } from "./types";

const { id } = copy.header.sections.aboutMe;

function resumePreviewHref(href = "/cv.pdf") {
  if (!/^\/(?![/\\])/.test(href)) return href;
  const url = new URL(href, "https://portfolio.invalid");
  if (!url.pathname.endsWith("/cv.pdf")) return href;
  url.searchParams.set("view", "1");
  return `${url.pathname}${url.search}${url.hash}`;
}

export const AboutMeSection = ({ profile = fallback }: AboutMeSectionOptions) => {
  const text = getPortfolioCopy(profile.portfolioLanguage);
  return (
    <Section eyebrow={text.about} sectionId={id} subtitle={text.aboutSubtitle} title={text.about}>
      <div className={aboutMeSectionStyles.element1}>
        <div className={aboutMeSectionStyles.element2}>
          {profile.about.map((paragraph) => (
            <Typography className={aboutMeSectionStyles.element3} key={paragraph}>
              {paragraph}
            </Typography>
          ))}
          <div className={aboutMeSectionStyles.element4}>
            <Button
              aria-label={text.resume}
              className={aboutMeSectionStyles.element5}
              endIcon={<PdfIcon />}
              href={resumePreviewHref(profile.cvUrl)}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              {text.resume}
            </Button>
            <SocialLinks profile={profile} />
          </div>
        </div>
      </div>
    </Section>
  );
};
