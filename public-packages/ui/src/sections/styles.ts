import "./section-presentation.css";

import type { CSSProperties } from "react";

export const presenterStyles = {
  description: "section-description",
  period: "section-item-period [font-size:0.85rem]",
  prose:
    "section-prose [display:grid] [gap:var(--spacing-s)] [&_article[data-slot=card]]:[padding:var(--spacing-sm)]",
  value: "section-item-value [font-size:2rem] [font-weight:650]",
  video: "w-full max-h-[37.5rem] aspect-video rounded-lg bg-black object-contain",
} as const;

export function sectionPresentationClassName(
  composition: string,
  type: string,
  view: string,
): string {
  return `folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px] group-data-[portfolio-type=consultant]/folio:first:border-t-0 group-data-[portfolio-type=consultant]/folio:first:pt-0 group-data-[portfolio-type=minimal]/folio:py-9 group-data-[portfolio-type=minimal]/folio:[&_h2]:font-[Georgia,serif] group-data-[portfolio-type=minimal]/folio:[&_h2:not([data-heading-variant^=display])]:text-[28px] group-data-[portfolio-type=minimal]/folio:[&_h2]:tracking-[-0.02em] [&_h2]:mt-0 [&_h2]:mb-lg [&_h2]:text-balance [&_h2:not([data-heading-variant])]:text-section [&_h2]:leading-[1.15] [&_h2]:font-[550] [&_h2]:tracking-[-0.045em] [&_h3]:mt-0 [&_h3]:mb-s [&_h3:not([data-heading-variant])]:text-item [&_h3]:leading-[1.4] [&_h3]:font-semibold [&_p]:mb-md [&_p]:text-body [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_li]:mb-2 [&_li]:pl-1 [&_li]:text-body [&_li]:leading-[1.8] [&_li]:text-muted-foreground [&_dd]:text-body [&_dd]:leading-[1.8] [&_dd]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:list-disc [&_ul]:pl-[22px] configured-section min-w-0 wrap-anywhere library-section composition-${composition} section-type-${type} section-view-${view}`;
}

const compositionLayout = {
  cta: "text-center [&_a]:mt-4 [&_a]:inline-flex [&_a]:rounded-lg [&_a]:bg-primary [&_a]:px-5 [&_a]:py-3 [&_a]:font-semibold [&_a]:text-[#08111f]",
  statistics: "[&_h3]:text-[clamp(2rem,5vw,3.5rem)] [&_h3]:text-primary",
} as const;

export function customPortfolioSectionClassName(composition: string): string {
  const layout = compositionLayout[composition as keyof typeof compositionLayout] ?? "";
  return `folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px] group-data-[portfolio-type=consultant]/folio:first:border-t-0 group-data-[portfolio-type=consultant]/folio:first:pt-0 group-data-[portfolio-type=minimal]/folio:py-9 group-data-[portfolio-type=minimal]/folio:[&_h2]:font-[Georgia,serif] group-data-[portfolio-type=minimal]/folio:[&_h2:not([data-heading-variant^=display])]:text-[28px] group-data-[portfolio-type=minimal]/folio:[&_h2]:tracking-[-0.02em] [&_h2]:mt-0 [&_h2]:mb-[30px] [&_h2:not([data-heading-variant])]:text-section [&_h2]:leading-[1.15] [&_h2]:font-[550] [&_h2]:tracking-[-0.045em] [&_h3]:mt-0 [&_h3]:mb-3 [&_h3:not([data-heading-variant])]:text-item [&_h3]:leading-[1.4] [&_h3]:font-semibold [&_p]:mb-[18px] [&_p]:text-body [&_p]:leading-[1.8] [&_p]:text-muted-foreground [&_li]:mb-2 [&_li]:pl-1 [&_li]:text-body [&_li]:leading-[1.8] [&_li]:text-muted-foreground [&_dd]:text-body [&_dd]:leading-[1.8] [&_dd]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:list-disc [&_ul]:pl-[22px] configured-section min-w-0 wrap-anywhere composition-${composition} ${layout}`;
}

export const customPortfolioSectionInlineStyle1: CSSProperties = { whiteSpace: "pre-line" };
