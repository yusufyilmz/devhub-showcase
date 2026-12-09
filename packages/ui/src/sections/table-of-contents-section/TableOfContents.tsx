import { ArrowRight } from "lucide-react";

import { SectionHeading } from "../../typography/section-heading/SectionHeading";
import type { SectionProps } from "../types";

export function TableOfContents({ anchors, section }: SectionProps) {
  const entries = anchors?.filter(({ id }) => id !== section.id) ?? [];
  if (!section.visible || entries.length === 0) return null;

  return (
    <nav
      aria-labelledby={`${section.id}-heading`}
      className="@container/table-of-contents w-full min-w-0 scroll-mt-24 py-xl @min-[64rem]:py-2xl"
      data-section-type="table-of-contents"
      id={section.id}
    >
      <div className="grid min-w-0 items-start gap-lg @min-[56rem]/table-of-contents:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] @min-[56rem]/table-of-contents:gap-xl">
        <SectionHeading
          className="@min-[40rem]/table-of-contents:[&_[data-heading-variant]]:text-6xl"
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
          variant="display"
        />
        {/* biome-ignore lint/a11y/noRedundantRoles: Retain ordered list semantics in Safari when markers are hidden. */}
        <ol className="m-0 grid list-none p-0" role="list">
          {entries.map(({ id, title }, index) => (
            <li className="min-w-0 border-t border-border/70" key={id}>
              <a
                className="grid min-w-0 grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-md rounded-sm px-s py-md text-lg font-medium wrap-anywhere underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @min-[40rem]/table-of-contents:text-2xl"
                href={`#${id}`}
              >
                <span aria-hidden="true" className="font-mono text-xs tabular-nums text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {title}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
