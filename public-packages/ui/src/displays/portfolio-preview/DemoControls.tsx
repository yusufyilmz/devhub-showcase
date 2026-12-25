import { Button } from "../../actions/button";
import { previewMonoClass } from "../../theme/preview/preview-styles";
import {
  type PortfolioAccentId,
  type PortfolioTheme,
  portfolioAccentIds,
  portfolioThemes,
} from "../../theme/variables/portfolio-themes";

const group = "m-0 flex min-w-0 flex-wrap gap-[6px] border-0 p-0";
const swatchClass =
  "grid size-[19px] place-items-center rounded-[50%] text-[10px] text-primary-foreground aria-pressed:outline-1 aria-pressed:outline-offset-[3px] aria-pressed:outline-muted-foreground aria-pressed:outline-solid";

function themeSwatchColor(id: PortfolioTheme) {
  const mode = portfolioThemes.find((item) => item.id === id)?.swatch ?? "dark";
  return {
    backgroundColor: `rgb(var(--portfolio-surface-${mode}))`,
    color: `rgb(var(--portfolio-text-${mode}))`,
  };
}

/** Accent and theme swatches under the demo. */
export function DemoControls({
  accent,
  onAccentChange,
  onThemeChange,
  theme,
}: {
  accent: PortfolioAccentId;
  onAccentChange: (accent: PortfolioAccentId) => void;
  onThemeChange: (theme: PortfolioTheme) => void;
  theme: PortfolioTheme;
}) {
  return (
    <div className="mt-[17px] flex flex-wrap items-center gap-[11px] text-[10px] text-muted-foreground">
      <span>Try an accent</span>
      <fieldset className={`${group} max-w-full flex-[1_1_12rem]`}>
        <legend className="sr-only">Preview accent color</legend>
        {portfolioAccentIds.map((item) => (
          <Button
            aria-label={`Preview in ${item}`}
            aria-pressed={accent === item}
            className={swatchClass}
            data-preview-palette={item}
            key={item}
            onClick={() => onAccentChange(item)}
            style={{ backgroundColor: "rgb(var(--portfolio-accent-choice-dark))" }}
            title={item}
            type="button"
            unstyled
          >
            <span aria-hidden="true">{accent === item ? "✓" : ""}</span>
          </Button>
        ))}
      </fieldset>
      <fieldset className={group}>
        <legend className="sr-only">Preview theme</legend>
        {portfolioThemes.map((item) => (
          <Button
            aria-label={`Preview the ${item.name} theme`}
            aria-pressed={theme === item.id}
            className={swatchClass}
            data-portfolio-theme={item.id}
            key={item.id}
            onClick={() => onThemeChange(item.id)}
            style={themeSwatchColor(item.id)}
            title={item.name}
            type="button"
            unstyled
          >
            <span aria-hidden="true">{theme === item.id ? "✓" : ""}</span>
          </Button>
        ))}
      </fieldset>
      <span className={`ml-auto text-[8px] ${previewMonoClass}`}>Illustrative preview</span>
    </div>
  );
}
