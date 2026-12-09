import "./legal-text-section.css";

import { cn } from "cn";

import { Card } from "../../../cards";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";

export function LegalTextSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.renderer === "text") return <LegalReading {...props} />;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      sectionType="legal-text"
      width="reading"
    >
      <div className={sectionFrameProseClassName}>
        <ItemCollections {...props} />
      </div>
    </SectionFrame>
  );
}

function LegalReading({ section, language }: SectionProps) {
  const alignment = section.options?.alignment ?? "left";
  const headingId = `${section.id}-heading`;
  const navigationLabel = language === "tr" ? "Bu sayfada" : "On this page";
  const clauses = section.items.map((item, index) => ({
    id: `${section.id}-clause-${item.id}`,
    item,
    number: `§${index + 1}`,
  }));
  return (
    <SectionFrame
      className={cn(
        "legal-reading min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl",
        alignment === "center" &&
          "[&_.section-frame-heading]:text-center [&_.section-frame-heading_p]:mx-auto",
        alignment === "right" &&
          "[&_.section-frame-heading]:text-end [&_.section-frame-heading_p]:ms-auto",
      )}
      context="composed"
      heading={
        <SectionHeading
          className="@min-[40rem]/legal:[&_[data-heading-variant]]:text-6xl"
          description={section.options?.description}
          id={headingId}
          level={2}
          title={section.title}
          variant="display"
        />
      }
      id={section.id}
      sectionType="legal-text"
    >
      {clauses.length > 0 && (
        <div className="grid min-w-0 items-start gap-lg @min-[56rem]/legal:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] @min-[56rem]/legal:gap-xl">
          <nav
            aria-label={navigationLabel}
            className="legal-reading-navigation min-w-0 border-s border-border ps-md"
            data-single-clause={clauses.length === 1 ? "true" : undefined}
          >
            <p className="mb-xs font-mono text-xs tracking-wide text-muted-foreground uppercase">
              {navigationLabel}
            </p>
            <ul className="grid gap-xs">
              {clauses.map(({ id, item, number }) => (
                <li key={id}>
                  <a
                    className="inline-flex items-baseline gap-xs rounded-sm text-base font-medium text-primary wrap-anywhere hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                    href={`#${id}`}
                  >
                    <span aria-hidden="true" className="shrink-0">
                      {number}
                    </span>{" "}
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid min-w-0 gap-md">
            {clauses.map(({ id, item, number }) => (
              <Card
                asChild
                className="grid min-w-0 gap-md p-lg"
                interaction="static"
                key={id}
                layout="plain"
                surface="portfolio"
              >
                <article
                  aria-labelledby={`${id}-heading`}
                  className="scroll-mt-24 wrap-anywhere [&_a]:underline [&_pre]:overflow-x-auto"
                  id={id}
                >
                  <p aria-hidden="true" className="font-mono text-xs text-primary">
                    {number}
                  </p>
                  <h3
                    className="text-[1.375rem] leading-tight font-semibold tracking-tight @min-[40rem]/legal:text-[1.625rem]"
                    id={`${id}-heading`}
                  >
                    {item.title}
                  </h3>
                  <div className="grid min-w-0 gap-s leading-relaxed text-muted-foreground">
                    <ItemContent item={item} language={language} />
                  </div>
                </article>
              </Card>
            ))}
          </div>
        </div>
      )}
    </SectionFrame>
  );
}
