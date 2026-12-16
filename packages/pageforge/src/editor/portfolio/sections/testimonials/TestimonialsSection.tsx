import { ItemCollections } from "../content/ItemCollections";
import { CollectionFrame } from "../frame/CollectionFrame";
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
    <CollectionFrame section={section} type="testimonials">
      {section.renderer === "cards" ? (
        <TestimonialCards section={section} />
      ) : (
        <ItemCollections {...props} quote />
      )}
    </CollectionFrame>
  );
}
