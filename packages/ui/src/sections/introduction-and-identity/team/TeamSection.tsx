import "./team-section.css";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";
import { MemberPortraitCard } from "./MemberPortraitCard";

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
              <MemberPortraitCard
                bio={
                  <ItemContent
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
