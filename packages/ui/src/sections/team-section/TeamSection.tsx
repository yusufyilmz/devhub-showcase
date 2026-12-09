import "./team-section.css";

import { getNameInitials } from "@shared/config";

import { Card } from "../../cards";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";
import { ItemCollections } from "../../display/collection-view/ItemCollections";
import { ItemContent } from "../../display/collection-view/ItemContent";
import { isSectionImage } from "../../display/media/iis-section-image";
import { SectionHeading } from "../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

export function TeamSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const headingId = `${section.id}-heading`;
  if (section.renderer === "cards") {
    return (
      <section
        aria-labelledby={headingId}
        className="team-identity-section scroll-mt-24 min-w-0"
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="team"
        id={section.id}
      >
        <SectionHeading
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
        />
        {section.items.length > 0 && (
          <div className="team-identity-grid">
            {section.items.map((item) => (
              <Card
                asChild
                className="team-identity-card"
                interaction="static"
                key={item.id}
                layout="plain"
              >
                <article>
                  <Avatar className="team-identity-portrait">
                    {isSectionImage(item.imageUrl) && (
                      <AvatarImage alt="" loading="lazy" src={item.imageUrl} />
                    )}
                    <AvatarFallback aria-hidden="true" />
                    <span aria-hidden="true" className="team-identity-initials">
                      {getNameInitials(item.title)}
                    </span>
                  </Avatar>
                  <div className="team-identity-copy">
                    {item.value && <p className="team-identity-role">{item.value}</p>}
                    <h3 className="text-[1.625rem] font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <ItemContent
                      item={{ ...item, imageUrl: undefined, value: undefined }}
                      language={language}
                    />
                  </div>
                </article>
              </Card>
            ))}
          </div>
        )}
      </section>
    );
  }
  return (
    <section
      aria-labelledby={headingId}
      className={sectionPresentationClassName(section.composition ?? "team", "team", "team")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="team"
      id={section.id}
    >
      <h2 id={headingId}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <ItemCollections {...props} />
    </section>
  );
}
