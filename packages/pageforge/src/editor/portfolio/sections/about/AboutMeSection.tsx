import "./about-me-section.css";

import { profile as fallback, getPortfolioCopy } from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";
import { Avatar } from "@mydevstudio/ui/avatar";
import { Button as StudioButton } from "@mydevstudio/ui/button";
import { Typography } from "@mydevstudio/ui/typography";

import { Section } from "../frame/Section";
import { SocialIcon } from "../social/SocialIcon";
import { SocialLinks } from "../social/SocialLinks";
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
            <Avatar
              aria-hidden="true"
              className="about-me-monogram"
              initials={getNameInitials(name)}
            />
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
                endIcon={<SocialIcon kind="pdf" />}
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
