import "./site-mockup.css";

import { cn } from "../../styles/cn";
import { PreviewThemeFrame } from "../../theme/preview-theme";
import { previewChromeClass, previewDotsClass } from "../../theme/preview-theme/styles";
import { SiteBody } from "./SiteBody";
import { displayFont, sizes } from "./styles";
import type { SiteMockupProps } from "./types";

/** A miniature sample website: browser chrome, site navigation and kind-specific content. */
export function SiteMockup({ site, size = "card", className }: SiteMockupProps) {
  return (
    <PreviewThemeFrame
      accent={site.accent}
      aria-hidden="true"
      className={cn(
        "flex flex-1 flex-col transition-[transform,box-shadow] duration-[220ms] ease-[ease] motion-reduce:transition-none",
        sizes[size].frame,
        size === "large" && site.kind === "portfolio" && "site-mockup-flush",
        className,
      )}
      data-site={site.kind}
      data-slot="site-mockup"
      theme={site.theme}
    >
      <div className={previewChromeClass}>
        <span className={previewDotsClass}>
          <i />
          <i />
          <i />
        </span>
        <span>{site.url}</span>
        <span>↗</span>
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col gap-[14px] overflow-hidden px-[18px] pt-[16px] pb-[18px]",
          sizes[size].page,
          "leading-[1.5]",
        )}
      >
        <div className="flex items-baseline justify-between gap-[12px] border-b border-border pb-[10px]">
          <strong className={cn("text-[13px]", displayFont)}>{site.name}</strong>
          <span className="text-[7px] tracking-[0.16em] whitespace-pre text-muted-foreground uppercase">
            {site.nav.join("   ")}
          </span>
        </div>
        <SiteBody site={site} size={size} />
      </div>
    </PreviewThemeFrame>
  );
}
