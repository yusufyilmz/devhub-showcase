import { useId } from "react";

import { safeLink } from "@shared/utils";

import { SectionHeading } from "../../../typography/section-heading/SectionHeading";

export type TimelineLayoutEntry = {
  id: string;
  period: string;
  title: string;
  detail: string;
  links?: readonly { id: string; label: string; href: string }[];
};
export type TimelineLayoutsProps = {
  layout: "publications" | "release-notes";
  title: string;
  entries: readonly TimelineLayoutEntry[];
};
export function TimelineLayouts({ layout, title, entries }: TimelineLayoutsProps) {
  const headingId = useId();
  const publications = layout === "publications";
  return (
    <section aria-labelledby={headingId} className="@container bg-background text-foreground">
      <div className="mx-auto max-w-[90rem] px-5 py-10 @min-[60rem]:px-20 @min-[60rem]:py-16">
        <SectionHeading id={headingId} level={2} title={title} />
        <ol className="mt-6 list-none border-y border-border p-0">
          {entries.map((entry) => (
            <li
              className="grid gap-2 border-b border-border py-5 last:border-0 @min-[45rem]:grid-cols-[minmax(5rem,0.2fr)_1fr] @min-[45rem]:gap-8"
              key={entry.id}
            >
              <span className="font-mono text-sm text-muted-foreground">{entry.period}</span>
              <div className="grid min-w-0 gap-2">
                <h3
                  className={
                    publications
                      ? "font-serif text-xl leading-tight @min-[45rem]:text-2xl"
                      : "text-lg font-semibold"
                  }
                >
                  {entry.title}
                </h3>
                <p className="text-sm text-muted-foreground">{entry.detail}</p>
                {entry.links?.length ? (
                  <div className="flex flex-wrap gap-3 text-sm">
                    {entry.links
                      .filter((link) => safeLink(link.href) || /^\/(?![\\/])/.test(link.href))
                      .map((link) => (
                        <a
                          className="text-primary underline underline-offset-4"
                          href={link.href}
                          key={link.id}
                        >
                          {link.label}
                        </a>
                      ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
