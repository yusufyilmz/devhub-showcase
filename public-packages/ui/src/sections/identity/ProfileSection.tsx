import "./profile-section.css";

import { cn } from "cn";

import { Card } from "../../cards/card";
import { Avatar } from "../../feedback/avatar";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import { SectionHeading } from "../../section/section-heading";
import { getNameInitials } from "../../utils/initials";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import { isSectionImage } from "../content/section-image";
import type { SectionProps } from "../types";

export function ProfileSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  const headingId = `${section.id}-heading`;
  const cards = section.renderer === "cards";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        cards && "profile-identity-section",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        cards ? (
          <div className="grid gap-xs" id={headingId}>
            <h2 className="profile-identity-label">{section.title}</h2>
            {section.options?.description && (
              <p className="text-muted-foreground">{section.options.description}</p>
            )}
          </div>
        ) : (
          <SectionHeading
            description={section.options?.description}
            id={headingId}
            level={2}
            title={section.title}
          />
        )
      }
      id={section.id}
      sectionType="profile"
      width="contained"
    >
      {cards ? (
        <div className="grid gap-md">
          {section.items.map((item) => (
            <Card
              asChild
              className="profile-identity-card"
              interaction="static"
              key={item.id}
              layout="plain"
            >
              <article>
                <Avatar
                  alt=""
                  aria-hidden="true"
                  className="profile-identity-portrait"
                  initials={getNameInitials(item.title)}
                  src={isSectionImage(item.imageUrl) ? item.imageUrl : undefined}
                />
                <div className="profile-identity-copy">
                  <h3>{item.title}</h3>
                  <SectionItemContent
                    item={{ ...item, imageUrl: undefined, value: undefined }}
                    language={language}
                  />
                  {item.value && <p className="font-medium text-primary">{item.value}</p>}
                </div>
              </article>
            </Card>
          ))}
        </div>
      ) : (
        <div className={sectionFrameProseClassName}>
          <SectionItems {...props} />
        </div>
      )}
    </SectionFrame>
  );
}
