"use client";
import styles from "./inspector.module.css";

import { createContext, type ReactNode, useContext, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeAsset, PageForgeSectionTheme } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { ChevronDown, Palette, RotateCcw } from "@mystudio/ui/icons";
import { LayoutPicker } from "@mystudio/ui/layout-picker";
import { SelectField, type SelectFieldProps, SelectItem } from "@mystudio/ui/select";
import { AppearanceCustomizer } from "@mystudio/ui/theme-customizer";

import {
  type ContainerParents,
  type ThemeContext,
  themeInheritance,
} from "../../document/pages/theme-inheritance";
import { useSystemPageForgeTheme } from "../../renderer/PageForgeTheme";
import { presetValues, resetThemeSetting } from "../../renderer/theme";

export const ThemeParents = createContext<ThemeContext | null>(null);

type Scope = "site" | "page" | "row" | "column" | "placement" | "section" | "group" | "block";
const defaults: PageForgeSectionTheme = {
  theme: "platform",
  ...presetValues({ theme: "platform" }),
};

function useThemeFields(
  theme: PageForgeSectionTheme,
  write: (value: PageForgeSectionTheme) => void,
  scope: Scope,
  parents?: ContainerParents,
) {
  const t = useMessages().studio.themeSources;
  const context = useContext(ThemeParents);
  const inheritance = themeInheritance(
    context,
    theme,
    scope === "block" || scope === "group",
    presetValues,
    parents,
  );
  const values = { ...defaults, ...inheritance.values };
  function renderField(key: keyof PageForgeSectionTheme, label: string, control: ReactNode) {
    const changed = theme[key] !== undefined && !(key === "mode" && theme.mode === "system");
    const inherited = inheritance.sources[key];
    const parent = inherited === "theme preset" ? t.preset : t[inherited ?? "default"];
    const reduced =
      (key === "animation" || key === "transition") &&
      values[key] === "none" &&
      inherited !== "theme preset";
    const source = changed && !reduced ? t[scope] : parent;
    const fallback = key === "mode" ? t.system : t.default;
    const value = (changed && !reduced ? theme[key] : values[key]) ?? fallback;
    const reset = t.reset
      .replace("{setting}", label)
      .replace("{source}", parent)
      .replace("{value}", values[key] ?? fallback);
    return (
      <div className={styles.setting} data-setting={key} key={key}>
        <div data-setting-header="">
          <span>{label}</span>
          <span data-changed={changed}>
            {value.charAt(0).toUpperCase() + value.slice(1).replaceAll("-", " ")} · {source}
          </span>
          <Button
            aria-label={t.resetLabel.replace("{setting}", label)}
            disabled={!changed}
            onClick={() => write(resetThemeSetting(theme, key))}
            presentation="icon"
            size="sm"
            title={reset}
            type="button"
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        </div>
        {control}
      </div>
    );
  }
  return { renderField, values };
}

export function Choice<T extends string>({
  label,
  value,
  choices,
  write,
  empty,
  labels,
  inline,
  size,
}: {
  label: string;
  value?: string;
  choices: readonly T[];
  write: (value: string) => void;
  empty?: string;
  labels?: Record<T, string>;
  inline?: boolean;
  size?: SelectFieldProps["size"];
}) {
  return (
    <SelectField
      emptyLabel={empty}
      inline={inline}
      label={label}
      onValueChange={write}
      size={size}
      value={value ?? ""}
    >
      {choices.map((key) => (
        <SelectItem key={key} value={key}>
          {labels?.[key] ?? key}
        </SelectItem>
      ))}
    </SelectField>
  );
}

// Each editor supplies its own eligible assets (for example, posters require approval).
export function AssetField({
  assets,
  empty,
  label,
  missing,
  unavailable,
  value,
  write,
  size,
}: {
  assets: readonly PageForgeAsset[];
  empty?: string;
  label: string;
  missing?: string;
  unavailable?: string;
  value?: string;
  write: (asset?: PageForgeAsset) => void;
  size?: SelectFieldProps["size"];
}) {
  const absent = value && !assets.some((asset) => asset.id === value);
  return (
    <>
      <SelectField
        emptyLabel={empty}
        label={label}
        onValueChange={(id) => write(assets.find((asset) => asset.id === id))}
        size={size}
        value={value ?? ""}
      >
        {value && absent && unavailable && (
          <SelectItem disabled value={value}>
            {unavailable}
          </SelectItem>
        )}
        {assets.map((asset) => (
          <SelectItem key={asset.id} value={asset.id}>
            {asset.label}
          </SelectItem>
        ))}
      </SelectField>
      {absent && missing && <span role="status">{missing}</span>}
    </>
  );
}
export const appearanceTools = [
  "Theme",
  "Color",
  "Font",
  "Spacing",
  "Surface",
  "Motion",
  "Effects",
  "Layout",
] as const;
export type Category = (typeof appearanceTools)[number];

export function StylePicker({
  theme = {},
  write,
  category,
  select,
  layout,
  scope = "block",
  parents,
}: {
  theme?: PageForgeSectionTheme;
  write: (value: PageForgeSectionTheme) => void;
  category?: Category;
  select?: (category: Category) => void;
  layout?: ReactNode;
  scope?: Scope;
  parents?: ContainerParents;
}) {
  const t = useMessages().studio.themeSources;
  const system = useSystemPageForgeTheme();
  const [open, setOpen] = useState(false);
  const { values, renderField } = useThemeFields(theme, write, scope, parents);
  const title = t.title.replace("{source}", t[scope]);
  const controls = (
    <div className={styles.theme}>
      <AppearanceCustomizer
        activeCategory={category === "Spacing" ? "Size" : category}
        description={
          {
            block: "Only this block changes. Defaults follow the section.",
            column: t.containerHelp,
            group: t.containerHelp,
            page: "Applies to sections that follow this page.",
            placement: t.containerHelp,
            row: t.containerHelp,
            section: "Only this section changes. Defaults follow the page.",
            site: "Defaults for every page and section. Local overrides stay in place.",
          }[scope]
        }
        inheritedMode={values.mode && values.mode !== "system" ? values.mode : system}
        inheritedValues={values}
        layoutControls={layout}
        mode={theme.mode ?? "system"}
        navigation="builder"
        onCategoryChange={(next) => select?.(next === "Size" ? "Spacing" : next)}
        onModeChange={(mode) =>
          write(mode === "system" ? resetThemeSetting(theme, "mode") : { ...theme, mode })
        }
        onValueChange={(key, value) =>
          write(
            value === undefined
              ? resetThemeSetting(theme, key)
              : {
                  ...(key === "theme" ? resetThemeSetting(theme, "portfolio-theme") : theme),
                  [key]: value,
                },
          )
        }
        renderField={renderField}
        systemModeLabel={scope === "site" ? "System" : scope === "page" ? "Default" : "Inherit"}
        title={title}
        values={theme}
        viewport="compact"
      />
      <Button
        disabled={!Object.values(theme).some(Boolean)}
        onClick={() => write({})}
        variant="outline"
      >
        Reset {scope} theme
      </Button>
    </div>
  );
  return category ? (
    controls
  ) : (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary data-menu-row="">
        <Palette />
        <span className="flex-1">{parents ? title : "Appearance"}</span>
        <ChevronDown />
      </summary>
      {open && controls}
    </details>
  );
}

type Diagram =
  | "masonry"
  | "single"
  | "stack"
  | "row"
  | "grid"
  | "split"
  | "tight"
  | "normal"
  | "roomy";
export function LayoutSample({ layout, width }: { layout: Diagram; width?: number }) {
  const count =
    layout === "single"
      ? 1
      : layout === "split"
        ? 2
        : layout === "grid" || layout === "masonry"
          ? 4
          : 3;
  return (
    <span
      aria-hidden="true"
      className={styles.diagram}
      data-diagram={layout}
      style={
        layout === "split" && width
          ? { gridTemplateColumns: `${width}fr ${100 - width}fr` }
          : undefined
      }
    >
      {["a", "b", "c", "d"].slice(0, count).map((id) => (
        <i
          key={id}
          style={layout === "masonry" && (id === "b" || id === "c") ? { height: "60%" } : undefined}
        />
      ))}
    </span>
  );
}
export function VisualPicker<T extends Diagram>({
  name,
  options,
  value,
  choose,
}: {
  name: string;
  options: readonly T[];
  value: string;
  choose: (id: T) => void;
}) {
  return (
    <LayoutPicker
      className={options.length === 3 ? styles.trio : styles.tiles}
      onValueChange={(id) => {
        const option = options.find((opt) => opt === id);
        if (option) choose(option);
      }}
      options={options.map((id) => ({
        id,
        label: id.charAt(0).toUpperCase() + id.slice(1),
        preview: <LayoutSample layout={id} />,
      }))}
      title={name}
      value={value}
      viewport="compact"
    />
  );
}
const spacing = { normal: "comfortable", roomy: "spacious", tight: "compact" } as const;
export function SpacingPicker({
  scope,
  name,
  theme,
  write,
}: {
  name: string;
  scope: Scope;
  theme?: PageForgeSectionTheme;
  write: (value: PageForgeSectionTheme) => void;
}) {
  const { values, renderField } = useThemeFields(theme ?? {}, write, scope);
  const selected = theme?.spacing ?? values?.spacing;
  const control = (
    <VisualPicker
      choose={(id) => write({ ...theme, spacing: spacing[id] })}
      name={name}
      options={["tight", "normal", "roomy"] as const}
      value={selected === "compact" ? "tight" : selected === "spacious" ? "roomy" : "normal"}
    />
  );
  return renderField("spacing", name, control);
}

export function isCategory(value: string | null): value is Category {
  return appearanceTools.some((name) => value === name);
}
