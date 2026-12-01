import { ArrowDownRight } from "lucide-react";

import type { SectionProps } from "../types";

export function TableOfContents({ anchors, section }: SectionProps) {
  const entries = anchors?.filter(({ id }) => id !== section.id) ?? [];
  if (!section.visible || entries.length === 0) return null;

  return (
    <nav
      aria-label={section.title}
      className="grid w-full max-w-lg scroll-mt-24 gap-s rounded-xl border border-border/75 bg-card p-md text-card-foreground sm:p-lg"
      data-section-type="table-of-contents"
      id={section.id}
    >
      <h2 className="m-0 text-base font-semibold tracking-tight">{section.title}</h2>
      {section.options?.description && (
        <p className="m-0 text-sm leading-relaxed text-muted-foreground">
          {section.options.description}
        </p>
      )}
      <ol className="m-0 grid list-none divide-y divide-border/70 p-0">
        {entries.map(({ id, title }) => (
          <li className="min-w-0" key={id}>
            <a
              className="flex items-center justify-between gap-md rounded-sm py-s text-sm font-medium wrap-anywhere underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              href={`#${id}`}
            >
              {title}
              <ArrowDownRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
