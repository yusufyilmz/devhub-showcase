import type { ReactNode } from "react";

import {
  type AuthorableSectionType,
  authorableSections,
  type CustomSection,
} from "@internal/types";

import { sectionPresentationClassName } from "../styles";

type CollectionFrameProps = {
  section: CustomSection;
  type: AuthorableSectionType;
  children: ReactNode;
};

/** Keep the saved anchor, title and layout attributes identical across collection views. */
export function CollectionFrame({ section, type, children }: CollectionFrameProps) {
  const { alignment = "left", columns = 3, description } = section.options ?? {};
  const headingId = `${section.id}-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className={sectionPresentationClassName(
        section.composition ?? type,
        type,
        authorableSections[type].view,
      )}
      data-alignment={alignment}
      data-columns={columns}
      data-section-type={type}
      id={section.id}
    >
      <h2 id={headingId}>{section.title}</h2>
      {description && <p className="section-description">{description}</p>}
      {children}
    </section>
  );
}
