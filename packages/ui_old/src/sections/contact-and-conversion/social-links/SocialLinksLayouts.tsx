import "./social-links-layouts.css";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame } from "../../section/section-frame";

export type SocialLinksLayoutsProps = {
  id: string;
  title: string;
  description?: string;
  layout: "creator" | "business" | "musician";
  portraitSrc?: string;
  feature?: {
    title: string;
    description?: string;
    href?: string;
    imageSrc?: string;
    narrowImageSrc?: string;
  };
  links: readonly { label: string; href: string; emphasis?: boolean }[];
  caption?: string;
};

export function SocialLinksLayouts({
  id,
  title,
  description,
  layout,
  portraitSrc,
  feature,
  links,
  caption,
}: SocialLinksLayoutsProps) {
  const validLinks = links.filter(({ href }) => safeLink(href));

  return (
    <SectionFrame
      className="social-links-layout"
      id={id}
      labelledBy={`${id}-heading`}
      layout={layout}
      sectionType="social-links"
    >
      <div className="social-links-layout-panel">
        {portraitSrc && (
          <picture className="social-links-layout-portrait">
            <img alt="" height={96} src={portraitSrc} width={128} />
          </picture>
        )}
        <SectionHeading
          className="social-links-layout-heading"
          description={description}
          id={`${id}-heading`}
          level={2}
          title={title}
        />
        {feature && (
          <Card className="social-links-layout-feature" interaction="static" layout="plain">
            {feature.imageSrc && (
              <picture className="social-links-layout-artwork">
                {feature.narrowImageSrc && (
                  <source media="(max-width: 29.99rem)" srcSet={feature.narrowImageSrc} />
                )}
                <img alt="" height={318} src={feature.imageSrc} width={424} />
              </picture>
            )}
            <div className="social-links-layout-feature-copy">
              <h3 className="font-semibold">{feature.title}</h3>
              {feature.href && safeLink(feature.href) ? (
                <a className="social-links-layout-feature-link" href={feature.href}>
                  {feature.description || feature.title}
                </a>
              ) : (
                feature.description && <p>{feature.description}</p>
              )}
            </div>
          </Card>
        )}
        {validLinks.length > 0 && (
          <ul className="social-links-layout-links">
            {validLinks.map(({ emphasis, href, label }) => (
              <li key={href}>
                <StudioButton
                  className="social-links-layout-action"
                  data-emphasis={emphasis || undefined}
                  fullWidth
                  href={href}
                  variant="unstyled"
                >
                  {label}
                  <span aria-hidden="true">↗</span>
                </StudioButton>
              </li>
            ))}
          </ul>
        )}
        {caption && <p className="social-links-layout-caption">{caption}</p>}
      </div>
    </SectionFrame>
  );
}
