"use client";

import "../layouts/portfolio.css";

import type { CSSProperties } from "react";

import {
  type ColorMode,
  getPortfolioThemeVariables,
  getPreviewAccent,
} from "../../theme/model/portfolio-themes";
import type { AppearanceSelection, ThemeSample } from "./types";

export function ThemePreview({
  appearance,
  sample,
  mode,
}: {
  appearance: AppearanceSelection;
  sample: ThemeSample;
  mode: ColorMode;
}) {
  const theme = appearance.theme ?? "studio";
  const accent = appearance.accent ?? "cyan";
  return (
    <section
      aria-label="Portfolio theme preview"
      className="theme-preview min-w-0 wrap-anywhere rounded-xl border border-border/75 bg-background p-md text-foreground md:p-lg"
      data-mode={mode}
      data-portfolio-theme={theme}
      style={{ ...getPortfolioThemeVariables(theme), ...getPreviewAccent(accent) } as CSSProperties}
    >
      <p className="folio-eyebrow mb-5 mt-0 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
        {sample.location}
      </p>
      <h3 className="theme-preview-title my-3 font-[family-name:var(--portfolio-display)] text-[clamp(28px,4vw,46px)] leading-[1.2] font-[var(--portfolio-heading-weight)] tracking-[-0.03em]">
        {sample.name}
      </h3>
      <p className="theme-preview-role mb-4 text-primary">{sample.title}</p>
      <p className="theme-preview-summary max-w-[660px] text-sm leading-[1.8] text-muted-foreground">
        {sample.summary}
      </p>
      <div className="theme-preview-card mt-6 rounded-[var(--portfolio-radius)] border border-border bg-card p-5 [&_p]:mt-2 [&_p]:text-[13px] [&_p]:leading-[1.7] [&_p]:text-muted-foreground">
        <strong>{sample.experienceLabel}</strong>
        <p>{sample.position ?? "Your experience will appear here."}</p>
      </div>
    </section>
  );
}
