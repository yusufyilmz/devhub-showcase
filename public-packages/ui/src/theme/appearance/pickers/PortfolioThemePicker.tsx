"use client";

import { type CSSProperties, useId } from "react";

import { RotateCcw } from "lucide-react";

import { ChoiceTiles } from "../../../editors/ChoiceTiles";
import { Typography } from "../../../typography/typography";
import { useAppearanceText } from "../../provider/labels/appearance-config-context";
import { type PortfolioTheme, portfolioThemes } from "../../variables/portfolio-themes";

export type PortfolioThemePickerProps = {
  title: string;
  description?: string;
  value?: PortfolioTheme;
  onValueChange?: (value: PortfolioTheme | undefined) => void;
  allowInherited?: boolean;
};

const inherited = "page-default";

/** Pair with data-portfolio-theme on the same element, which supplies the variables. */
function portfolioPreviewStyle(value: string): CSSProperties {
  const theme = portfolioThemes.find((item) => item.id === value);
  if (!theme) return {};
  return {
    background: `rgb(var(--portfolio-surface-${theme.swatch}))`,
    borderRadius: "var(--portfolio-radius)",
    color: `rgb(var(--portfolio-text-${theme.swatch}))`,
    fontFamily: "var(--portfolio-display)",
  };
}

export function PortfolioThemePicker({
  title,
  description,
  value,
  onValueChange,
  allowInherited = false,
}: PortfolioThemePickerProps) {
  const id = useId();
  const text = useAppearanceText();
  const options: { id: string; name: string }[] = portfolioThemes.map(({ id, name }) => ({
    id: String(id),
    name: text.name(String(id), "portfolio-theme", name),
  }));
  if (allowInherited) options.unshift({ id: inherited, name: text.pageDefault });
  return (
    <fieldset
      className="grid min-w-0 gap-sm rounded-xl border border-border bg-card p-md text-card-foreground shadow-sm"
      data-slot="theme-picker"
      disabled={!onValueChange}
    >
      <legend className="float-left w-full text-lg font-semibold" id={`${id}-title`}>
        {title}
      </legend>
      {description && (
        <Typography
          as="p"
          className="text-sm text-muted-foreground"
          id={`${id}-description`}
          variant="inherit"
        >
          {description}
        </Typography>
      )}
      <ChoiceTiles
        className="grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))]"
        describedBy={description ? `${id}-description` : undefined}
        labelledBy={`${id}-title`}
        onValueChange={
          onValueChange &&
          ((selected) =>
            onValueChange(portfolioThemes.find(({ id: themeId }) => themeId === selected)?.id))
        }
        options={options.map((option) => ({
          id: option.id,
          label: option.name,
          preview: (
            <span
              className="grid size-10 place-items-center rounded-lg border border-border bg-muted text-base font-semibold"
              data-portfolio-theme={option.id}
              style={portfolioPreviewStyle(option.id)}
            >
              {option.id === inherited ? <RotateCcw className="size-4" /> : "Aa"}
            </span>
          ),
        }))}
        orientation="row"
        value={value ?? (allowInherited ? inherited : "")}
      />
    </fieldset>
  );
}
