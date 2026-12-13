import { cn } from "cn";

import { DetailFact, type DetailFactEntry } from "../../detail-fact/DetailFact";

export type ProjectFactsProps = {
  facts: readonly DetailFactEntry[];
  layout?: "responsive" | "row" | "stack";
};

export function ProjectFacts({ facts, layout = "responsive" }: ProjectFactsProps) {
  if (!facts.length) return null;

  return (
    <div className="@container min-w-0">
      <dl
        className={cn(
          "m-0 grid min-w-0 gap-5 rounded-[calc(0.875rem*var(--radius-scale,1))] border border-border bg-card p-[1.375rem] text-card-foreground",
          layout === "responsive" &&
            "@min-[40rem]:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] @min-[40rem]:gap-x-[3.25rem] @min-[40rem]:px-[1.875rem] @min-[40rem]:pt-[1.875rem] @min-[40rem]:pb-[1.1875rem]",
          layout === "row" &&
            "grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-[3.25rem] px-[1.875rem] pt-[1.875rem] pb-[1.1875rem]",
        )}
        data-layout={layout}
        data-section-type="project-facts"
      >
        {facts.map(({ id, label, value }) => (
          <DetailFact key={id} label={label} value={value} />
        ))}
      </dl>
    </div>
  );
}
