/** biome-ignore-all lint/complexity/noExcessiveCognitiveComplexity: <explanation> */
import "../section/sections.css";

import { ItemContent } from "../collection-view/CollectionView";
import { SectionCollectionView } from "../collection-view/SectionCollectionView";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { FAQBlock } from "./FAQBlock";

export function FAQSection(props: SectionProps) {
  const { section, language } = props;
  const { layout } = section.options ?? {};
  const faqLayout = layout === "faq-stacked" || layout === "faq-reversed" ? layout : undefined;
  if (!faqLayout && section.renderer !== "accordion") {
    if (!section.visible || (!section.items.length && !section.options?.description)) return null;
    return (
      <section
        aria-labelledby={`${section.id}-heading`}
        className={sectionPresentationClassName(section.composition ?? "faq", "faq", "accordion")}
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="faq"
        id={section.id}
      >
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        {section.options?.description && (
          <p className={presenterStyles.element8}>{section.options.description}</p>
        )}
        <SectionCollectionView {...props} type="faq" />
      </section>
    );
  }
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <FAQBlock
      className="scroll-mt-[100px] border-t border-border/70 py-lg wrap-anywhere sm:py-xl data-[alignment=center]:text-center data-[alignment=right]:text-right"
      data-alignment={section.options?.alignment}
      data-section-layout={layout}
      data-section-type="faq"
      description={section.options?.description}
      headingId={`${section.id}-heading`}
      id={section.id}
      items={section.items.map((item) => ({
        content: <ItemContent item={item} language={language} />,
        id: item.id,
        title: item.title,
      }))}
      layout={faqLayout}
      title={section.title}
    />
  );
}
