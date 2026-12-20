import type { ReactNode } from "react";

import { cn } from "../../styles/cn";

type Region = "header" | "hero" | "main" | "aside" | "footer";
export type CompositionLayoutProps = Partial<Record<Region, ReactNode>> & {
  layout: "cover" | "gallery" | "flow" | "split-scroll";
  children?: ReactNode;
};

export function CompositionLayout({ layout, children, ...regions }: CompositionLayoutProps) {
  function renderRegion(region: Region) {
    if (!regions[region]) return null;
    return (
      <div
        className={cn(
          "grid min-w-0 content-start gap-xl",
          region === "main" && layout === "gallery" && "@min-[40rem]:grid-cols-2",
          region === "hero" &&
            layout === "cover" &&
            "min-h-64 place-content-center rounded-xl bg-muted p-xl text-center",
        )}
        data-pageforge-region={region}
      >
        {regions[region]}
      </div>
    );
  }
  const aside = layout === "split-scroll" ? renderRegion("aside") : null;
  return (
    <>
      {renderRegion("header")}
      {renderRegion("hero")}
      <div
        className={cn("grid min-w-0 gap-xl", aside && "@min-[48rem]:grid-cols-[2fr_minmax(0,1fr)]")}
      >
        <div className="grid min-w-0 content-start gap-xl">{renderRegion("main")}</div>
        {aside && (
          <aside
            aria-label="Related content"
            className="min-w-0 @min-[48rem]:sticky @min-[48rem]:top-(--spacing-xl) @min-[48rem]:self-start print:static"
          >
            {aside}
          </aside>
        )}
      </div>
      {children}
      {renderRegion("footer")}
    </>
  );
}
