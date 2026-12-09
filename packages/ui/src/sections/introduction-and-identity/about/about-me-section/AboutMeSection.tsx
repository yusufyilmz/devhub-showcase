import "./about-me-section.css";

import { getNameInitials } from "@shared/config";
import { profile as fallback, getPortfolioCopy } from "@shared/types";

import { StudioButton } from "../../../../actions/studio-button";
import { Avatar, AvatarFallback } from "../../../../core/avatar";
import { Typography } from "../../../../display";
import { PdfIcon } from "../../../../icons";
import { Section } from "../../../../layout";
import { SocialLinks } from "../../../contact-and-conversion/social-links/SocialLinks";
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
  const name = profile.name.trim();
  const role = profile.title.trim();
  return (
    <Section eyebrow={text.about} sectionId={id} subtitle={text.aboutSubtitle} title={text.about}>
      <div className="about-me-layout">
        <div className="about-me-grid" data-has-monogram={name ? true : undefined}>
          {name && (
            <Avatar aria-hidden="true" className="about-me-monogram">
              <AvatarFallback>{getNameInitials(name)}</AvatarFallback>
            </Avatar>
          )}
          {(name || role) && (
            <div className="about-me-identity">
              {name && <h3>{name}</h3>}
              {role && <p>{role}</p>}
            </div>
          )}
          <div className="about-me-biography">
            {profile.about.map((paragraph) => (
              <Typography className={aboutMeSectionStyles.paragraph} key={paragraph}>
                {paragraph}
              </Typography>
            ))}
            <div className="about-me-actions">
              <StudioButton
                aria-label={text.resume}
                className={aboutMeSectionStyles.resume}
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
      </div>
    </Section>
  );
};
