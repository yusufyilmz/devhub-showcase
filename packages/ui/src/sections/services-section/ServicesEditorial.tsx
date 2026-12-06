import { cn } from "cn";

import { Card } from "../../cards";
import { ItemContent } from "../../display/collection-view/ItemContent";
import type { SectionProps } from "../types";

/** The "services-editorial" layout: heading beside a numbered stack of service cards. */
export function ServicesEditorial({ section, language }: SectionProps) {
  const headingId = `${section.id}-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className="@container scroll-mt-24 min-w-0 py-xl"
      data-section-layout="services-editorial"
      data-section-type="services"
      id={section.id}
    >
      <div className="grid min-w-0 gap-lg @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:gap-xl">
        <div className="grid min-w-0 content-start gap-sm wrap-anywhere @3xl:sticky @3xl:top-24 @3xl:self-start">
          <h2
            className="text-balance text-3xl font-semibold tracking-tight @3xl:text-5xl"
            id={headingId}
          >
            {section.title}
          </h2>
          {section.options?.description && (
            <p className="max-w-prose text-pretty leading-relaxed text-muted-foreground @3xl:text-lg">
              {section.options.description}
            </p>
          )}
        </div>
        {section.items.length > 0 && (
          <ol className="grid min-w-0 list-none content-start gap-sm p-0">
            {section.items.map((item, index) => (
              <Card
                asChild
                className="grid min-w-0 content-start gap-sm rounded-2xl border-border/70 p-md wrap-anywhere @lg:p-lg"
                interaction="static"
                key={item.id}
                layout="plain"
              >
                <li>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-12 place-items-center rounded-full text-sm font-medium tabular-nums",
                      index === 0
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-muted text-foreground",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight @lg:text-2xl">
                    {item.title}
                  </h3>
                  <div className="grid min-w-0 gap-s leading-relaxed text-muted-foreground [&_a]:w-fit [&_a]:text-foreground [&_a]:underline [&_pre]:max-w-full [&_pre]:overflow-x-auto">
                    <ItemContent item={item} language={language} />
                  </div>
                </li>
              </Card>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
