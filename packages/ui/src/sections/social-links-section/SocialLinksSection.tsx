import "../section/sections.css";

import { SectionCollectionView } from "../collection-view/SectionCollectionView";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

export function SocialLinksSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "social-links",
        "social-links",
        "links",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="social-links"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <SectionCollectionView {...props} type="social-links" />
    </section>
  );
}
