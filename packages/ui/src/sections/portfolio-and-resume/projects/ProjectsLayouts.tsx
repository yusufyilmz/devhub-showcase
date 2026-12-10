import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
export type ProjectLayoutItem = { id: string; title: string; detail: string; artwork: ReactNode };
export type ProjectsLayoutsProps = {
  layout: "featured-and-asymmetric" | "case-index";
  title: string;
  description?: string;
  projects: readonly ProjectLayoutItem[];
};
export function ProjectsLayouts({ layout, title, description, projects }: ProjectsLayoutsProps) {
  const titleId = useId();
  const index = layout === "case-index";
  return (
    <section aria-labelledby={titleId} className="@container bg-background text-foreground">
      <div className="mx-auto grid max-w-[90rem] gap-8 px-5 py-10 @min-[52rem]:gap-12 @min-[52rem]:px-20 @min-[52rem]:py-16">
        <SectionHeading description={description} id={titleId} level={2} title={title} />
        <ul
          className={cn(
            "m-0 grid min-w-0 list-none gap-6 p-0",
            !index && "@min-[52rem]:grid-cols-20",
          )}
        >
          {projects.map((p, i) => (
            <li
              className={cn(
                "grid min-w-0 items-start gap-2",
                index
                  ? "grid-cols-[minmax(5rem,20%)_1fr] items-center gap-4 border-t border-border pt-4"
                  : i === 0
                    ? "@min-[52rem]:col-span-13"
                    : i === 1
                      ? "@min-[52rem]:col-span-7"
                      : "@min-[52rem]:col-span-10",
              )}
              key={p.id}
            >
              <div
                className={cn(
                  "overflow-hidden [&>*]:size-full [&_img]:object-cover",
                  index
                    ? "aspect-[250/150]"
                    : "aspect-[4/3] @min-[52rem]:aspect-auto @min-[52rem]:h-[clamp(16rem,39cqi,35rem)]",
                  !index && i > 1 && "@min-[52rem]:h-[clamp(15rem,30cqi,27rem)]",
                )}
              >
                {p.artwork}
              </div>
              <div className="grid min-w-0 gap-1">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
