import { isValidElement, type ReactNode } from "react";

import { cn } from "cn";

import type { SectionFrameProps } from "./types";

/** Direct-child prose rhythm. Do not target every descendant paragraph. */
export const sectionFrameProseClassName = "grid gap-2 [&>p]:m-0";

function headingId(heading: ReactNode) {
  if (!isValidElement(heading)) return undefined;
  const id = (heading.props as { id?: unknown }).id;
  return typeof id === "string" && id.length > 0 ? id : undefined;
}

export function SectionFrame({
  id,
  heading,
  children,
  context = "standalone",
  surface = "plain",
  width = "contained",
  className,
  labelledBy: labelledById,
  sectionType,
  layout,
}: SectionFrameProps) {
  const band = width === "bleed" && surface !== "card";
  return (
    <section
      aria-labelledby={labelledById ?? headingId(heading)}
      className={cn(
        "my-0 grid min-w-0 gap-[var(--space-lg)] md:gap-[var(--space-xl)]",
        width === "reading" && "mx-auto w-full max-w-prose",
        width === "bleed" && "w-full",
        band && "px-[var(--layout-gutter)] py-[var(--section-space)]",
        surface === "muted" && "rounded-[var(--radius-card)] bg-muted/50",
        surface === "card" &&
          "rounded-[var(--radius-card)] border border-border bg-card p-[var(--space-md)] shadow-sm md:p-[var(--space-lg)]",
        className,
      )}
      data-section-context={context}
      data-section-layout={layout}
      data-section-surface={surface}
      data-section-type={sectionType}
      data-section-width={width}
      id={id}
    >
      {heading}
      <div className="min-w-0">{children}</div>
    </section>
  );
}
