import { SectionItems } from "../content/SectionItems";
import { CollectionFrame } from "../core/CollectionFrame";
import type { SectionProps } from "../types";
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
    <CollectionFrame section={section} type="testimonials" view="quotes">
      {section.renderer === "cards" ? (
        <TestimonialCards section={section} />
      ) : (
        <SectionItems {...props} quote />
      )}
    </CollectionFrame>
  );
}
