import { Section } from "../../section/section";
import { SectionHeading } from "../../section/section-heading";
import { CollectionFrame } from "../CollectionFrame";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { TerminalStep } from "./TerminalStep";

export function QuickstartSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.renderer === "steps") return <TerminalSteps {...props} />;
  return (
    <CollectionFrame section={section} type="quickstart" view="steps">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}

function TerminalSteps({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="@container/quickstart min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl data-[alignment=center]:[&_.section-frame-heading]:text-center data-[alignment=center]:[&_.section-frame-heading_p]:mx-auto data-[alignment=right]:[&_.section-frame-heading]:text-end data-[alignment=right]:[&_.section-frame-heading_p]:ms-auto"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="quickstart"
      id={section.id}
      layout="custom"
    >
      <SectionHeading
        className="mb-lg @min-[40rem]/quickstart:[&_[data-heading-variant]]:text-6xl"
        description={section.options?.description}
        id={headingId}
        level={2}
        title={section.title}
        variant="display"
      />
      {section.items.length > 0 && (
        // biome-ignore lint/a11y/noRedundantRoles: Retain ordered list semantics in Safari when markers are hidden.
        <ol className="grid list-none gap-md @min-[56rem]/quickstart:grid-cols-2" role="list">
          {section.items.map(({ code, ...item }, index) => (
            <TerminalStep
              command={code}
              detail={<SectionItemContent item={item} language={language} />}
              key={item.id}
              language={language}
              number={index + 1}
              title={item.title}
            />
          ))}
        </ol>
      )}
    </Section>
  );
}
