import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import { CollectionFrame } from "../core/CollectionFrame";
import type { SectionProps } from "../types";
import { FAQBlock } from "./FAQBlock";

export function FAQSection(props: SectionProps) {
  const { section, language } = props;
  const { layout } = section.options ?? {};
  const faqLayout = layout === "faq-stacked" || layout === "faq-reversed" ? layout : undefined;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (!faqLayout && section.renderer !== "accordion") {
    return (
      <CollectionFrame section={section} type="faq" view="accordion">
        <SectionItems {...props} />
      </CollectionFrame>
    );
  }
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
        content: <SectionItemContent item={item} language={language} />,
        id: item.id,
        title: item.title,
      }))}
      layout={faqLayout}
      title={section.title}
    />
  );
}
