import "./section/section-presentation.css";

import type { CSSProperties } from "react";

export const presenterStyles = {
  element1: "w-full max-h-[37.5rem] aspect-video rounded-lg bg-black object-contain",
  element2: "section-item-value [font-size:2rem] [font-weight:650]",
  element3: "section-item-period [font-size:0.85rem]",
  element5:
    "section-prose [display:grid] [gap:var(--spacing-s)] [&_article[data-slot=card]]:[padding:var(--spacing-sm)]",
  element8: "section-description",
} as const;

export function collectionViewClassName(...values: unknown[]): string {
  return `section-${values[0]}`;
}

export function sectionPresentationClassName(...values: unknown[]): string {
  return `folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px] group-data-[portfolio-type=consultant]/folio:first:border-t-0 group-data-[portfolio-type=consultant]/folio:first:pt-0 group-data-[portfolio-type=minimal]/folio:py-9 group-data-[portfolio-type=minimal]/folio:[&_h2]:font-[Georgia,serif] group-data-[portfolio-type=minimal]/folio:[&_h2:not([data-heading-variant^=display])]:text-[28px] group-data-[portfolio-type=minimal]/folio:[&_h2]:tracking-[-0.02em] [&_h2]:mt-0 [&_h2]:mb-lg [&_h2]:text-balance [&_h2:not([data-heading-variant])]:text-section [&_h2]:leading-[1.15] [&_h2]:font-[550] [&_h2]:tracking-[-0.045em] [&_h3]:mt-0 [&_h3]:mb-s [&_h3:not([data-heading-variant])]:text-item [&_h3]:leading-[1.4] [&_h3]:font-semibold [&_p]:mb-md [&_p]:text-body [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_li]:mb-2 [&_li]:pl-1 [&_li]:text-body [&_li]:leading-[1.8] [&_li]:text-muted-foreground [&_dd]:text-body [&_dd]:leading-[1.8] [&_dd]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:list-disc [&_ul]:pl-[22px] configured-section min-w-0 wrap-anywhere library-section composition-${values[0]} section-type-${values[1]} section-view-${values[2]}`;
}

export const presenterInlineStyle1: CSSProperties = { whiteSpace: "pre-line" };
