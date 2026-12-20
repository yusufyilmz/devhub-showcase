import styles from "./inspector.module.css";

import type { ReactNode } from "react";

import type { PageForgeSectionTheme } from "@internal/types/page";
import { updateAppearance } from "@mydevstudio/ui/appearance";
import { LayoutPicker } from "@mydevstudio/ui/layout-picker";
import type { AppearanceValues } from "@mydevstudio/ui/theme/appearance";
import { ThemeCustomizer } from "@mydevstudio/ui/theme-customizer";

type CardTheme = Pick<PageForgeSectionTheme, "brand" | "font" | "mode">;

export function CardThemeControls({
  theme,
  apply,
  reset,
}: {
  theme?: CardTheme;
  apply: (patch: CardTheme) => void;
  reset: (key: keyof CardTheme) => void;
}) {
  return (
    <div className={styles.theme}>
      <ThemeCustomizer
        description="Only this card changes. Defaults follow the section."
        mode={theme?.mode}
        onModeChange={(mode) => (mode === "system" ? reset("mode") : apply({ mode }))}
        onValueChange={(key, value) => {
          if (key !== "brand" && key !== "font") return;
          if (!value) reset(key);
          else apply({ [key]: value });
        }}
        section={["mode", "brand", "font"]}
        systemModeLabel="Inherit"
        title="Card theme"
        values={theme ?? {}}
        viewport="compact"
      />
    </div>
  );
}

export function ThemeControls({
  title,
  scope,
  theme = {},
  inheritedMode,
  layout,
  change,
}: {
  title: string;
  scope: "page" | "section";
  theme?: AppearanceValues;
  inheritedMode?: "light" | "dark";
  layout: ReactNode;
  change: (values: AppearanceValues) => void;
}) {
  return (
    <div className={styles.theme}>
      <ThemeCustomizer
        description={
          scope === "page"
            ? "Applies to sections that follow this page."
            : "Only this section changes. Defaults follow the page."
        }
        inheritedMode={inheritedMode}
        layoutControls={layout}
        mode={theme.mode}
        navigation="builder"
        onModeChange={(mode) => {
          const next = { ...theme };
          if (mode === "system") Reflect.deleteProperty(next, "mode");
          else next.mode = mode;
          change(next);
        }}
        onValueChange={(key, value) => change(updateAppearance(theme, key, value))}
        systemModeLabel={scope === "page" ? "Default" : "Inherit"}
        title={title}
        values={theme}
        viewport="compact"
      />
    </div>
  );
}

export function VisualPicker<T extends string>({
  name,
  options,
  value,
  choose,
  preview,
  columns = 2,
}: {
  name: string;
  options: readonly T[];
  value: string;
  choose: (value: T) => void;
  preview: (value: T) => ReactNode;
  columns?: 2 | 3;
}) {
  return (
    <LayoutPicker
      className={columns === 3 ? styles.trio : styles.tiles}
      onValueChange={(id) => {
        const option = options.find((v) => v === id);
        if (option) choose(option);
      }}
      options={options.map((id) => ({
        id,
        label: id[0].toUpperCase() + id.slice(1),
        preview: preview(id),
      }))}
      title={name}
      value={value}
      viewport="compact"
    />
  );
}

export function LayoutSample({
  layout,
  width,
}: {
  width?: number;
  layout: "single" | "stack" | "row" | "grid" | "split" | "tight" | "normal" | "roomy";
}) {
  const count = layout === "single" ? 1 : layout === "split" ? 2 : layout === "grid" ? 4 : 3;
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
        <i key={id} />
      ))}
    </span>
  );
}
