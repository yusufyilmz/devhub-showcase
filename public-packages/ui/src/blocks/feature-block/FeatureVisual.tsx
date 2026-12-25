import type { CSSProperties } from "react";

import { cn } from "../../styles/cn";
import { type PortfolioTheme, portfolioThemes } from "../../theme/variables/portfolio-themes";
import type { FeatureVisualProps } from "./types";

const spacing = "mt-[18px] mb-[22px]";
const mono = "font-[family-name:var(--font-geist-mono,ui-monospace),monospace]";
const inner = "rounded-[calc(var(--radius)-2px)]";
const wash = "bg-[color-mix(in_srgb,var(--background)_45%,transparent)]";
const line =
  "block h-[6px] rounded-[99px] bg-[color-mix(in_srgb,var(--foreground)_18%,transparent)]";

function swatch(id: PortfolioTheme): CSSProperties {
  const mode = portfolioThemes.find((item) => item.id === id)?.swatch ?? "dark";
  return {
    background: `rgb(var(--portfolio-surface-${mode}))`,
    borderColor: `rgb(var(--portfolio-border-${mode}))`,
    color: `rgb(var(--portfolio-text-${mode}))`,
  };
}

function EditorVisual({ sections }: { sections: readonly string[] }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        spacing,
        "grid grid-cols-[0.8fr_1.6fr] gap-[10px] rounded-[var(--radius)] border border-border p-[10px]",
        wash,
      )}
    >
      <ul className="m-0 grid list-none gap-[5px] p-0 text-[10px]">
        {sections.slice(0, 4).map((name, index) => (
          <li
            className={cn(
              inner,
              "border border-border px-[8px] py-[5px] text-muted-foreground data-active:border-primary data-active:text-primary",
            )}
            data-active={index === 1 || undefined}
            key={name}
          >
            {name}
          </li>
        ))}
      </ul>
      <div className={cn(inner, "grid content-start gap-[7px] bg-card p-[10px]")}>
        <i
          className={cn(
            line,
            "h-[10px] w-[70%] bg-[color-mix(in_srgb,var(--foreground)_45%,transparent)]",
          )}
        />
        <i className={line} />
        <span className="h-[44px] rounded-[calc(var(--radius)-4px)] bg-[color-mix(in_srgb,var(--primary)_22%,transparent)]" />
      </div>
    </div>
  );
}

function DocumentVisual({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className={cn(spacing, "flex items-center gap-[22px]")}>
      <div className="flex h-[90px] w-[70px] shrink-0 items-end justify-between rounded-[5px_15px_5px_5px] border border-[color-mix(in_srgb,var(--primary)_45%,transparent)] bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] p-[12px] text-[20px] text-primary max-[761px]:h-[65px] max-[761px]:w-[48px] max-[761px]:p-[8px] max-[761px]:text-[14px]">
        <span className={cn(mono, "text-[12px] leading-[normal] max-[761px]:text-[9px]")}>
          {label}
        </span>
        ↗
      </div>
      <div className="grid flex-1 gap-[8px]">
        <i className={line} />
        <i className={cn(line, "w-[80%]")} />
        <i className={cn(line, "w-[55%]")} />
      </div>
    </div>
  );
}

function AddressVisual({ base, label, path }: { base: string; label: string; path: string }) {
  return (
    <div
      aria-hidden="true"
      className="my-[24px] flex items-center gap-[16px] rounded-[7px] border border-border bg-[color-mix(in_srgb,var(--background)_40%,transparent)] p-[20px]"
    >
      <span className="text-[25px] text-primary">↗</span>
      <div className="min-w-0">
        <small
          className={cn(
            mono,
            "text-[7px] leading-[normal] tracking-[0.12em] text-muted-foreground uppercase",
          )}
        >
          {label}
        </small>
        <p
          className={cn(
            mono,
            "mt-[5px] max-w-[390px] text-[10px] leading-[1.7] wrap-anywhere text-muted-foreground",
          )}
        >
          {base}
          <strong className="font-normal text-primary">{path}</strong>
        </p>
      </div>
    </div>
  );
}

/** One focal cue for a `FeatureBlock` card. It is hidden from assistive technology. */
export function FeatureVisual(props: FeatureVisualProps) {
  if (props.kind === "editor") return <EditorVisual sections={props.sections} />;
  if (props.kind === "document") return <DocumentVisual label={props.label} />;
  if (props.kind === "address") return <AddressVisual {...props} />;
  if (props.kind === "themes") {
    return (
      <div aria-hidden="true" className={cn(spacing, "grid grid-cols-4 gap-[8px]")}>
        {props.themes.map((theme) => (
          <span
            className="grid aspect-square place-items-center rounded-[var(--radius)] border text-[18px]"
            data-portfolio-theme={theme}
            key={theme}
            style={swatch(theme)}
          >
            Aa
          </span>
        ))}
      </div>
    );
  }
  if (props.kind === "chips") {
    return (
      <div aria-hidden="true" className={cn(spacing, "flex flex-wrap gap-[6px]")}>
        {props.items.map((name) => (
          <span
            className="rounded-[99px] border border-border px-[10px] py-[4px] text-[11px] nth-2:border-primary nth-2:text-primary"
            key={name}
          >
            {name}
          </span>
        ))}
      </div>
    );
  }
  return (
    <ul aria-hidden="true" className={cn(spacing, "grid list-none gap-[6px] p-0")}>
      {props.items.map((entry) => (
        <li
          className={cn(
            inner,
            mono,
            wash,
            "border-l-[3px] border-l-primary px-[10px] py-[7px] text-[11px] leading-[normal]",
          )}
          key={entry}
        >
          {entry}
        </li>
      ))}
    </ul>
  );
}
