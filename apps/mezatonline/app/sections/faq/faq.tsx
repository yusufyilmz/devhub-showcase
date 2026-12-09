import { FAQBlock } from "./faq-block";
import type { FAQSectionOptions } from "./types";

/** DevHub `home-section/faq.tsx` — landing FAQ section. */
export function FAQSection({
  description,
  eyebrow,
  headingId = "faq-title",
  items,
  revealLabels,
  sectionId = "faq",
  title,
}: FAQSectionOptions) {
  return (
    <FAQBlock
      description={description}
      eyebrow={eyebrow}
      headingId={headingId}
      id={sectionId}
      items={items}
      revealLabels={revealLabels}
      title={title}
      variant="landing"
    />
  );
}
