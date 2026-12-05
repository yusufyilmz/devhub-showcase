import "../section/sections.css";

import { Mail } from "lucide-react";

import { Card } from "../../cards";
import { sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { SectionNewsletterView } from "./SectionNewsletterView";

export function NewsletterSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "newsletter",
        "newsletter",
        "newsletter",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="newsletter"
      id={section.id}
    >
      <Card
        className="grid gap-md bg-linear-to-br from-primary/10 via-card to-card p-md sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-xl"
        interaction="static"
        layout="plain"
      >
        <div>
          <Mail aria-hidden="true" className="mb-s size-6 text-primary" />
          <h2 id={`${section.id}-heading`}>{section.title}</h2>
          {section.options?.description && <p>{section.options.description}</p>}
        </div>
        <SectionNewsletterView {...props} type="newsletter" />
      </Card>
    </section>
  );
}
