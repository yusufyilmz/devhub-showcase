import { profile as fallback, getPortfolioCopy } from "@shared/config";

import { StudioButton } from "../../actions/studio-button";
import { Typography } from "../../display";
import { PdfIcon } from "../../icons";
import { Section } from "../../layout";
import { SocialLinks } from "../social-links-section/SocialLinks";
import { aboutMeSectionStyles } from "./styles";
import type { AboutMeSectionOptions } from "./types";

const id = "about-me";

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
            <StudioButton
              aria-label={text.resume}
              className={aboutMeSectionStyles.element5}
              endIcon={<PdfIcon />}
              href={resumePreviewHref(profile.cvUrl)}
              rel="noopener noreferrer"
              target="_blank"
              variant="outline"
            >
              {text.resume}
            </StudioButton>
            <SocialLinks profile={profile} />
          </div>
        </div>
      </div>
    </Section>
  );
};
