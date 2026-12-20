import type { ReactNode } from "react";

import { AccordionContent, AccordionItem, AccordionTrigger } from "../../collections/accordion";

export function ChapterRow({
  body,
  number,
  title,
  value,
}: {
  body: ReactNode;
  number: string;
  title: string;
  value: string;
}) {
  return (
    <AccordionItem
      className="group/entry border-b-0 border-t border-border/70 last:border-b-0 data-[state=open]:border-t-primary"
      value={value}
    >
      <AccordionTrigger className="px-0 py-md hover:no-underline focus-visible:outline-ring [&>svg]:size-5">
        <span className="grid min-w-0 flex-1 grid-cols-[2.4rem_minmax(0,1fr)] items-baseline gap-sm @min-[56rem]:grid-cols-[3.5rem_minmax(0,1fr)]">
          <span
            aria-hidden="true"
            className="font-mono text-xs tabular-nums text-muted-foreground group-data-[state=open]/entry:text-primary"
          >
            {number}
          </span>
          <span className="text-[1.25rem] font-semibold tracking-tight wrap-anywhere @min-[40rem]:text-[1.625rem]">
            {title}
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="grid min-w-0 gap-s pb-md ps-[calc(2.4rem+var(--spacing-sm))] text-base leading-relaxed text-muted-foreground @min-[56rem]:ps-[calc(3.5rem+var(--spacing-sm))] [&_pre]:overflow-x-auto">
        {body}
      </AccordionContent>
    </AccordionItem>
  );
}
