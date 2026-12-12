import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";
import { TestimonialCards } from "./TestimonialCards";
import { TestimonialsLayout } from "./TestimonialsLayout";

export function TestimonialsSection(props: SectionProps) {
  const { section } = props;
  const { description, layout } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  if (layout === "testimonials-quote-pair" || layout === "testimonials-project-spotlight") {
    return <TestimonialsLayout {...props} layout={layout} />;
  }
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "testimonials",
        "testimonials",
        "quotes",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="testimonials"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      {section.renderer === "cards" ? (
        <TestimonialCards section={section} />
      ) : (
        <ItemCollections {...props} quote />
      )}
    </section>
  );
}
