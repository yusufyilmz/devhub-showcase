"use client";

import { useId } from "react";

import { RotateCcw } from "lucide-react";

import { type PortfolioTheme, portfolioThemes } from "@shared/types";

import { appearancePreviewStyle } from "../../effects/appearance/styles";
import { Typography } from "../../typography/typography";
import { ChoiceTiles } from "../ChoiceTiles";

export type ThemePickerProps = {
  title: string;
  description?: string;
  value?: PortfolioTheme;
  onValueChange?: (value: PortfolioTheme | undefined) => void;
  allowInherited?: boolean;
};

const inherited = "page-default";

export function ThemePicker({
  title,
  description,
  value,
  onValueChange,
  allowInherited = false,
}: ThemePickerProps) {
  const id = useId();
  const options: { id: string; name: string }[] = portfolioThemes.map(({ id, name }) => ({
    id: String(id),
    name,
  }));
  if (allowInherited) options.unshift({ id: inherited, name: "Page default" });
  return (
    <fieldset
      className="grid min-w-0 gap-sm rounded-xl border border-border bg-card p-md text-card-foreground"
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
        options={options.map((option, index) => ({
          id: option.id,
          label: option.name,
          preview: (
            <span
              className="grid size-10 place-items-center rounded-lg border border-border bg-muted text-base font-semibold"
              style={appearancePreviewStyle("portfolio-theme", option.id, index)}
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
