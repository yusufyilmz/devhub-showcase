import "./services-section.css";

import { Section } from "../../section/section";
import { SectionItemContent } from "../content/SectionItemContent";
import type { SectionProps } from "../types";

export function ServicesEditorial({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <Section
      aria-labelledby={headingId}
      className="services-editorial scroll-mt-24 min-w-0 wrap-anywhere"
      data-section-layout="services-editorial"
      data-section-type="services"
      id={section.id}
      layout="custom"
    >
      <header className="services-editorial-intro">
        <h2 id={headingId}>{section.title}</h2>
        {section.options?.description && (
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            {section.options.description}
          </p>
        )}
      </header>
      {section.items.length > 0 && (
        // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none.
        <ol className="services-editorial-list" role="list">
          {section.items.map((item, index) => (
            <li className="services-editorial-item" key={item.id}>
              <span aria-hidden="true" className="font-mono text-xs tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <div className="min-w-0 space-y-2 leading-normal [&_a]:underline [&_pre]:overflow-x-auto">
                <SectionItemContent item={item} language={language} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
