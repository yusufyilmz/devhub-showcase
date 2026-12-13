import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";
import { TerminalStep } from "./TerminalStep";

export function QuickstartSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.renderer === "steps") return <TerminalSteps {...props} />;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "quickstart",
        "quickstart",
        "steps",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="quickstart"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <ItemCollections {...props} />
    </section>
  );
}

function TerminalSteps({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className="@container/quickstart min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl data-[alignment=center]:[&_.section-frame-heading]:text-center data-[alignment=center]:[&_.section-frame-heading_p]:mx-auto data-[alignment=right]:[&_.section-frame-heading]:text-end data-[alignment=right]:[&_.section-frame-heading_p]:ms-auto"
      data-alignment={section.options?.alignment ?? "left"}
      data-section-type="quickstart"
      id={section.id}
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
              detail={<ItemContent item={item} language={language} />}
              key={item.id}
              language={language}
              number={index + 1}
              title={item.title}
            />
          ))}
        </ol>
      )}
    </section>
  );
}
