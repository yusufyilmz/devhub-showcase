import "./profile-section.css";

import { cn } from "cn";

import { getNameInitials } from "@shared/config";

import { Card } from "../../../cards";
import { Avatar, AvatarFallback, AvatarImage } from "../../../core/avatar";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";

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
                <Avatar className="profile-identity-portrait">
                  {isSectionImage(item.imageUrl) && (
                    <AvatarImage alt="" loading="lazy" src={item.imageUrl} />
                  )}
                  <AvatarFallback aria-hidden="true">{getNameInitials(item.title)}</AvatarFallback>
                </Avatar>
                <div className="profile-identity-copy">
                  <h3>{item.title}</h3>
                  <ItemContent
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
          <ItemCollections {...props} />
        </div>
      )}
    </SectionFrame>
  );
}
