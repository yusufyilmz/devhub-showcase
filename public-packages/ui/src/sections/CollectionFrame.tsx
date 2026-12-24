import type { ReactNode } from "react";

import { Section } from "../section/section";
import { sectionPresentationClassName } from "./styles";
import type { AuthorableSectionType, CustomSection } from "./types";

export type CollectionFrameProps = {
  view: string;
  section: Pick<CustomSection, "id" | "title" | "composition" | "options">;
  type: AuthorableSectionType;
  children: ReactNode;
};

/** Keep the saved anchor, title and layout attributes identical across collection views. */
export function CollectionFrame({ section, type, view, children }: CollectionFrameProps) {
  const { alignment = "left", columns = 3, description } = section.options ?? {};
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className={sectionPresentationClassName(section.composition ?? type, type, view)}
      data-alignment={alignment}
      data-columns={columns}
      data-section-type={type}
      id={section.id}
      layout="custom"
    >
      <h2 id={headingId}>{section.title}</h2>
      {description && <p className="section-description">{description}</p>}
      {children}
    </Section>
  );
}
