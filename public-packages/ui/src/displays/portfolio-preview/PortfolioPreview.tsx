"use client";

import "./portfolio-preview.css";

import { useThemePreview } from "../../theme/preview/PreviewTheme";
import { previewChromeClass, previewDotsClass } from "../../theme/preview/preview-styles";
import { SitePreview } from "../site-preview";
import { DemoControls } from "./DemoControls";
import { DemoCv } from "./DemoCv";
import { DemoSite } from "./DemoSite";
import type { PortfolioPreviewProps } from "./types";

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toLowerCase();
}

/** One sample profile shown as a portfolio and as a CV, in a themed browser frame. */
export function PortfolioPreview({
  address,
  projects,
  caption = "Your story, two ways",
  controls = true,
  name = "Your name",
  defaultView = "Portfolio",
  themeOverride,
  anchorId = "preview",
}: PortfolioPreviewProps) {
  const { accent, setAccent, setTheme, theme: localTheme } = useThemePreview();
  const theme = themeOverride ?? localTheme;
  return (
    <div className="themed-surface" data-portfolio-theme={theme}>
      <SitePreview
        address={address}
        caption={caption}
        className="relative min-w-0 max-[761px]:mx-auto max-[761px]:w-[min(100%,510px)]"
        classNames={{
          address: "min-w-0 truncate",
          caption:
            "font-[family-name:var(--font-geist-mono,ui-monospace),monospace] text-[10px] leading-[normal] text-muted-foreground max-[1001px]:hidden max-[761px]:inline max-[381px]:text-[8px]",
          chrome: previewChromeClass,
          indicators: previewDotsClass,
          panel: "min-h-[484px]",
          tab: "h-auto",
          tabs: "portfolio-demo-tabs flex rounded-[7px] border border-border bg-card p-[3px] group-data-[orientation=horizontal]/tabs:h-auto",
          toolbar: "mb-[12px] flex items-center justify-between",
        }}
        cv={<DemoCv name={name} />}
        defaultView={defaultView === "CV" ? "cv" : "portfolio"}
        footer={
          controls && (
            <DemoControls
              accent={accent}
              onAccentChange={setAccent}
              onThemeChange={setTheme}
              theme={theme}
            />
          )
        }
        frameProps={{
          className: "themed-frame",
          "data-portfolio-theme": theme,
          "data-preview-accent": accent,
        }}
        id={anchorId || undefined}
        portfolio={(openCv) => (
          <DemoSite initials={initialsOf(name)} name={name} onOpenCv={openCv} projects={projects} />
        )}
      />
    </div>
  );
}
