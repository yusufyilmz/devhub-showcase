import "./team-section.css";

import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { MemberPortraitCard } from "./MemberPortraitCard";

export function TeamSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const headingId = `${section.id}-heading`;
  if (section.renderer === "cards") {
    return (
      <Section
        aria-labelledby={headingId}
        className="team-identity-section scroll-mt-24 min-w-0"
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="team"
        id={section.id}
        layout="custom"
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
              <MemberPortraitCard
                bio={
                  <SectionItemContent
                    item={{ ...item, imageUrl: undefined, value: undefined }}
                    language={language}
                  />
                }
                imageUrl={item.imageUrl}
                key={item.id}
                name={item.title}
                role={item.value}
              />
            ))}
          </div>
        )}
      </Section>
    );
  }
  return (
    <CollectionFrame section={section} type="team" view="team">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}
