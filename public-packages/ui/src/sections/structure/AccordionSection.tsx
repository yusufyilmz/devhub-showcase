import { Accordion } from "../../collections/accordion";
import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { ChapterRow } from "./ChapterRow";

type AccordionSectionProps = SectionProps & {
  defaultExpandedItemId?: string;
  eyebrow?: string;
};

export function AccordionSection(props: AccordionSectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.renderer === "accordion") return <ProcessNotes {...props} />;
  return (
    <CollectionFrame section={section} type="accordion" view="accordion">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}

function ProcessNotes({
  defaultExpandedItemId,
  eyebrow,
  language,
  section,
}: AccordionSectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="@container min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl data-[alignment=center]:text-center data-[alignment=right]:text-end data-[alignment=center]:[&_.section-frame-heading_p]:mx-auto data-[alignment=right]:[&_.section-frame-heading_p]:ms-auto"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="accordion"
      id={section.id}
      layout="custom"
    >
      <div className="grid min-w-0 gap-lg @min-[56rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @min-[56rem]:gap-xl">
        <SectionHeading
          className="[&_.eyebrow]:font-mono [&_.eyebrow]:text-xs [&_.eyebrow]:text-primary [&_[data-heading-variant]]:leading-[1.06] @min-[40rem]:[&_[data-heading-variant]]:text-6xl"
          description={section.options?.description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={section.title}
          variant="display"
        />
        {section.items.length > 0 && (
          <Accordion collapsible defaultValue={defaultExpandedItemId} type="single">
            {section.items.map((item, index) => (
              <ChapterRow
                body={<SectionItemContent item={item} language={language} />}
                key={item.id}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
                value={item.id}
              />
            ))}
          </Accordion>
        )}
      </div>
    </Section>
  );
}
