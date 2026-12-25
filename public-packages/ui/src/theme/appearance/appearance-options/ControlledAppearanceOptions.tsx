"use client";

import "./appearance-options.css";

import { type ReactNode, useState } from "react";

import { useRootAttribute } from "../../../hooks/useRootAttribute";
import {
  type HiddenSetting,
  useAppearanceText,
} from "../../providers/labels/appearance-config-context";
import { useThemeScopeValue } from "../../providers/theme-scope/theme-scope-context";
import {
  type AppearanceMode,
  type AppearancePreference,
  type AppearanceSection,
  type AppearanceTile,
  type AppearanceValue,
  interfaceThemePresets,
  isAppearanceValue,
} from "../../variables";
import { getPortfolioThemeAppearance } from "../../variables/portfolio-themes";
import { AppearanceSteps } from "./AppearanceSteps";
import { AppearanceToolbar } from "./AppearanceToolbar";
import {
  appearanceTabs,
  type CategoryTab,
  categories,
  categoryFields,
  categoryName,
  fieldLabel,
} from "./categories";
import { EffectOverrides } from "./EffectOverrides";
import { ModeField } from "./ModeField";
import { PreferenceField } from "./PreferenceField";
import { matchesSetting, matchingEffects, modeMatches } from "./search";

export type ControlledAppearanceOptionsProps = {
  /** Hosts may show a field's source and reset action beside the control. */
  renderField?: (
    key: AppearancePreference | "mode",
    label: string,
    control: ReactNode,
  ) => ReactNode;
  /** Resolved parent choices for previews only. Never written to this scope. */
  inheritedValues?: Partial<Record<AppearancePreference, string>>;
  categoryLabel?: string;
  /** Keep an external tool rail in sync with the category tabs. */
  activeCategory?: CategoryTab;
  onCategoryChange?: (category: CategoryTab) => void;
  /** A builder can contribute its own Layout tab without storing layout as a preference. */
  layoutControls?: ReactNode;
  mode?: AppearanceMode;
  navigation?: "sidebar" | "tabs" | "orbit" | "builder";
  values: Partial<Record<AppearancePreference, string>>;
  onModeChange: (mode: AppearanceMode) => void;
  onReset?: () => void;
  onValueChange: <K extends AppearancePreference>(
    key: K,
    value: AppearanceValue<K> | undefined,
  ) => void;
  /** Hide advanced effect controls in the full picker. */
  includeOtherPreferences?: boolean;
  /** Settings left out of the panel and of search. */
  hidden?: readonly HiddenSetting[];
  /** Render one category or a host's ordered subset of supported fields without navigation. */
  section?: AppearanceSection | readonly ("mode" | AppearanceTile)[];
  /** Label for the automatic mode when the host inherits its enclosing scope. */
  systemModeLabel?: string;
  /** Swatch previews follow the host's resolved color mode when no override is selected. */
  inheritedMode?: "light" | "dark";
};

/** The mode that brand and theme swatches preview. */
function usePreviewMode(mode?: AppearanceMode, inherited?: "light" | "dark"): "light" | "dark" {
  const scope = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode");
  if (mode && mode !== "system") return mode;
  return inherited ?? scope?.mode ?? (rootMode === "dark" ? "dark" : "light");
}

/** What the chosen theme sets, so its values show as selected. */
function presetValues(
  values: ControlledAppearanceOptionsProps["values"],
  builder: boolean,
): ControlledAppearanceOptionsProps["values"] {
  const portfolio = builder ? values["portfolio-theme"] : undefined;
  return {
    ...(isAppearanceValue("theme", values.theme) && interfaceThemePresets[values.theme]),
    ...(isAppearanceValue("portfolio-theme", portfolio) && getPortfolioThemeAppearance(portfolio)),
  };
}

/** Renders scoped options using host-owned values. */
export function ControlledAppearanceOptions({
  renderField,
  inheritedValues,
  categoryLabel: categoryLabelProp,
  activeCategory,
  onCategoryChange,
  layoutControls,
  includeOtherPreferences = true,
  mode,
  navigation = "sidebar",
  onModeChange,
  onReset,
  onValueChange,
  section: only,
  systemModeLabel,
  hidden = [],
  inheritedMode,
  values,
}: ControlledAppearanceOptionsProps) {
  const [active, setActive] = useState<CategoryTab>("Theme");
  const [search, setSearch] = useState("");
  const text = useAppearanceText();
  const categoryLabel = categoryLabelProp ?? text.categories;
  const previewMode = usePreviewMode(mode, inheritedMode);
  const builder = navigation === "builder";
  const preset = { ...inheritedValues, ...presetValues(values, builder) };

  function field(key: AppearanceTile | "mode") {
    const control =
      key === "mode" ? (
        <ModeField
          key={key}
          mode={mode}
          onModeChange={onModeChange}
          systemModeLabel={systemModeLabel}
        />
      ) : (
        <PreferenceField
          builder={builder}
          key={key}
          mode={previewMode}
          onValueChange={onValueChange}
          preference={key}
          selectedValue={values[key] ?? preset[key]}
        />
      );
    return renderField ? renderField(key, fieldLabel(key, builder, text), control) : control;
  }

  // A host asked for exactly these fields: no search, tabs or headings.
  if (typeof only === "object")
    return (
      <div className="appearance-visual-options">
        <div className="appearance-section">
          {only.filter((key) => !hidden.includes(key)).map(field)}
        </div>
      </div>
    );

  const query = only ? "" : search.trim().toLocaleLowerCase(text.locale);
  const { tabs, current } = appearanceTabs({
    builder,
    hidden,
    includeEffects: includeOtherPreferences,
    includeLayout: Boolean(layoutControls),
    selected: activeCategory ?? active,
  });
  const tabbed = navigation === "tabs" || builder;
  const showLayout = tabbed && !only && !query && current === "Layout";
  const scrolls = !only && !tabbed;
  const showMode = modeMatches(only, query, text, hidden);
  const effects = matchingEffects(query, text, hidden);

  // One step per category that has something to show for this search, section or tab.
  const steps = categories.flatMap(([label, Icon]) => {
    if (only && label !== only) return [];
    if (!only && label === "Effects" && !includeOtherPreferences) return [];
    if (!only && !scrolls && !query && label !== current) return [];
    const title = categoryName(label, builder, text);
    const keys = categoryFields(label, builder, !!only, hidden).filter((key) =>
      matchesSetting(query, key, title, text),
    );
    const hasMode = (only ? label === "Color" : label === "Theme") && showMode;
    const hasEffects = label === "Effects" && effects.length > 0;
    if (!keys.length && !hasMode && !hasEffects) return [];
    const media = (
      <div className="appearance-section" key={label}>
        {hasMode && field("mode")}
        {keys.map(field)}
        {hasEffects && (
          <EffectOverrides
            groups={effects}
            key={query}
            onValueChange={onValueChange}
            overrides={values}
            renderField={renderField}
            searching={Boolean(query)}
            values={{ ...preset, ...values }}
          />
        )}
      </div>
    );
    return [{ icon: <Icon aria-hidden="true" size={16} />, id: label, media, title }];
  });

  return (
    <div className="appearance-visual-options">
      {!only && (
        <AppearanceToolbar
          builder={builder}
          categoryLabel={categoryLabel}
          onReset={onReset}
          onSearch={setSearch}
          onSelect={(tab) => {
            setActive(tab);
            onCategoryChange?.(tab);
            setSearch("");
          }}
          search={search}
          selected={query ? undefined : current}
          tabs={scrolls ? undefined : tabs}
        />
      )}
      {showLayout
        ? layoutControls
        : !steps.length && (
            <p className="text-sm text-muted-foreground" role="status">
              {text.empty}
            </p>
          )}
      <AppearanceSteps
        label={categoryLabel}
        navigation={scrolls ? (navigation === "orbit" ? "orbit" : "sidebar") : "plain"}
        query={query}
        steps={steps}
      />
    </div>
  );
}
