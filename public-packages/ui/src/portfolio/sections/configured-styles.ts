import type { CSSProperties } from "react";

export const configuredSectionStyles = {
  element1:
    "folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px] group-data-[portfolio-type=consultant]/folio:first:border-t-0 group-data-[portfolio-type=consultant]/folio:first:pt-0 group-data-[portfolio-type=minimal]/folio:py-9 group-data-[portfolio-type=minimal]/folio:[&_h2]:font-[Georgia,serif] group-data-[portfolio-type=minimal]/folio:[&_h2:not([data-heading-variant^=display])]:text-[28px] group-data-[portfolio-type=minimal]/folio:[&_h2]:tracking-[-0.02em] [&_h2]:mt-0 [&_h2]:mb-[30px] [&_h2:not([data-heading-variant])]:text-section [&_h2]:leading-[1.15] [&_h2]:font-[550] [&_h2]:tracking-[-0.045em] [&_h3]:mt-0 [&_h3]:mb-3 [&_h3:not([data-heading-variant])]:text-item [&_h3]:leading-[1.4] [&_h3]:font-semibold [&_p]:mb-[18px] [&_p]:text-body [&_p]:leading-[1.8] [&_p]:text-muted-foreground [&_li]:mb-2 [&_li]:pl-1 [&_li]:text-body [&_li]:leading-[1.8] [&_li]:text-muted-foreground [&_dd]:text-body [&_dd]:leading-[1.8] [&_dd]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:list-disc [&_ul]:pl-[22px] configured-section min-w-0 wrap-anywhere",
  element2: "configured-timeline list-none border-l border-border pl-6 [&>li]:py-3 [&>li]:pb-6",
} as const;

export const configuredSectionInlineStyle1: CSSProperties = { height: "auto", maxWidth: "100%" };
