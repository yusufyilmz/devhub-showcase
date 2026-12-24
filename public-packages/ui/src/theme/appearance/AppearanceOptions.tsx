"use client";

import "./appearance-options.css";

import { type ReactNode, useContext, useRef, useState } from "react";

import {
  Blend,
  Columns2,
  LayoutGrid,
  Move,
  Palette,
  RotateCcw,
  Sparkles,
  Star,
  SwatchBook,
  Type,
} from "lucide-react";

import { Button } from "../../actions/button";
import { ScrollProcess } from "../../effects/scroll-process";
import { useRootAttribute } from "../../hooks/useRootAttribute";
import { SearchBar } from "../../navigation/search-bar";
import { useThemeControls } from "../../navigation/theme-toggle/theme-context";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../overlays/tooltip";
import { Typography } from "../../typography/typography";
import { ColorPicker } from "../color-picker";
import {
  type AppearanceMode,
  type AppearanceValue,
  effectGroups,
  interfaceThemePresets,
  isAppearanceValue,
  themeOptions,
} from "../model/appearance";
import { getPortfolioThemeAppearance } from "../model/portfolio-themes";
import { cleanThemePreferences } from "../model/preferences";
import { PalettePicker, paletteOptions } from "../palette-picker";
import { ThemePicker } from "../theme-picker";
import { useThemeScopeValue } from "../theme-scope/context";
import {
  AppearanceConfigContext,
  type AppearanceText,
  type HiddenSetting,
  useAppearanceText,
} from "./appearance-config-context";
import { CompanionSettings, type CompanionSettingsLabels } from "./CompanionSettings";
import { EffectOverrides } from "./EffectOverrides";
import {
  type AppearancePreference,
  type AppearanceSection,
  type AppearanceTile,
  appearanceSections,
  choices,
  matchesSetting,
  matchingEffects,
  themePalette,
  updateAppearance,
} from "./options";
import { appearanceSample } from "./styles";

export type { AppearanceMode } from "../model/appearance";
export type { AppearancePreference } from "./options";

/** Personal editor state. Controlled section editors keep their own draft values. */
export function useAppearanceSettings() {
  const { preferences } = useThemeControls();
  const values = cleanThemePreferences(preferences.values);
  function onValueChange<K extends AppearancePreference>(key: K, value?: AppearanceValue<K>) {
    if (key === "portfolio-theme" && isAppearanceValue("portfolio-theme", value)) {
      preferences.setValues({
        ...values,
        ...getPortfolioThemeAppearance(value),
        "portfolio-theme": value,
      });
    } else {
      preferences.setValues(updateAppearance(values, key, value));
    }
  }
  return {
    mode: preferences.activeMode ?? "system",
    onModeChange: preferences.setMode,
    onReset: preferences.reset,
    onValueChange,
    values,
  };
}

type PreferenceChange = (preference: AppearancePreference) => void;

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
  activeCategory?: Category | "Layout";
  onCategoryChange?: (category: Category | "Layout") => void;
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

const categories = [
  ["Theme", LayoutGrid],
  ["Color", Palette],
  ["Font", Type],
  ["Size", Move],
  ["Surface", Blend],
  ["Motion", SwatchBook],
  ["Effects", Sparkles],
] as const;
type Category = (typeof categories)[number][0];
const themeFields = ["theme", "gradient"];

function PreferenceField({
  builder,
  mode,
  onValueChange,
  preference,
  selectedValue,
}: {
  mode: "light" | "dark";
  onValueChange: ControlledAppearanceOptionsProps["onValueChange"];
  builder: boolean;
  preference: AppearanceTile;
  selectedValue?: string;
}) {
  const text = useAppearanceText();
  const label = text.name(preference);
  const paletteNames = <T extends string>(options: { color: string; value: T }[]) =>
    options.map((option) => ({ ...option, label: text.name(option.value, preference) }));
  if (preference === "theme") {
    return (
      <PalettePicker
        label={label}
        onChange={(value) => onValueChange("theme", value || undefined)}
        options={themePalette(mode, text)}
        value={isAppearanceValue("theme", selectedValue) ? selectedValue : ""}
        variant="theme"
      />
    );
  }
  if (preference === "portfolio-theme") {
    return (
      <ThemePicker
        allowInherited
        onValueChange={(value) => onValueChange(preference, value)}
        title={builder ? text.portfolioThemes : label}
        value={isAppearanceValue(preference, selectedValue) ? selectedValue : undefined}
      />
    );
  }
  if (builder && preference === "brand") {
    return (
      <PalettePicker
        label={label}
        onChange={(value) => onValueChange("brand", value || undefined)}
        options={[
          { color: "var(--primary)", label: text.defaultOption, value: "" as const },
          ...paletteNames(paletteOptions(themeOptions.brand)),
        ]}
        value={isAppearanceValue("brand", selectedValue) ? selectedValue : ""}
      />
    );
  }
  if (preference === "brand" || preference === "companion") {
    return (
      <ColorPicker
        className="appearance-palette"
        mode={mode}
        onChange={(value) => onValueChange(preference, value)}
        preference={preference}
        value={isAppearanceValue(preference, selectedValue) ? selectedValue : undefined}
      />
    );
  }
  return (
    <fieldset className="appearance-group">
      <legend>{label}</legend>
      <div className="appearance-options" data-options={preference}>
        {(["", ...choices(preference)] as const).map((value) => (
          <Button
            aria-label={`${label}: ${value ? text.name(value, preference) : text.pageDefault}`}
            aria-pressed={(selectedValue ?? "") === value}
            className="appearance-choice"
            key={value}
            onClick={() => {
              if (!value) onValueChange(preference, undefined);
              else if (isAppearanceValue(preference, value)) onValueChange(preference, value);
            }}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              {...(value && {
                [`data-${preference === "container" ? "container-size" : preference}`]: value,
              })}
              data-elevation={value && preference === "effect-intensity" ? "glow" : undefined}
              data-kind={preference}
              data-sample={appearanceSample(preference, value)}
              data-value={value}
            >
              {!value && <RotateCcw className="size-4" />}
              {preference === "icon-color" && value && <Star className="size-4" />}
            </span>
            <span className="appearance-label">
              {value ? text.name(value, preference) : text.defaultOption}
            </span>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

const builderFields: Partial<Record<Category, readonly AppearanceTile[]>> = {
  Color: ["brand", "icon-color", "companion"],
  Font: ["font", "font-size", "weight", "line-height", "tracking", "scale"],
  Size: ["spacing", "radius", "container"],
  Theme: ["portfolio-theme", "theme", "gradient"],
};

function categoryName(label: Category | "Layout", builder: boolean, text: AppearanceText) {
  return text.name(builder && label === "Size" ? "Spacing" : label);
}

function categoryFields(
  label: Category,
  builder: boolean,
  standalone: boolean,
  hidden: readonly HiddenSetting[],
): readonly AppearanceTile[] {
  return allCategoryFields(label, builder, standalone).filter((key) => !hidden.includes(key));
}

function allCategoryFields(
  label: Category,
  builder: boolean,
  standalone: boolean,
): readonly AppearanceTile[] {
  const fields = builder && builderFields[label];
  if (fields) return fields;
  const source = appearanceSections.find(
    (section) => section.label === (label === "Theme" ? "Color" : label),
  );
  if (!source) return [];
  return standalone
    ? source.keys
    : source.keys.filter((key) => themeFields.includes(key) === (label === "Theme"));
}

function hasVisibleSettings(label: Category, builder: boolean, hidden: readonly HiddenSetting[]) {
  if (label === "Theme" && !hidden.includes("mode")) return true;
  if (label === "Effects")
    return effectGroups.some(([, keys]) => keys.some((k) => !hidden.includes(k)));
  return categoryFields(label, builder, false, hidden).length > 0;
}

function modeMatches(
  only: AppearanceSection | undefined,
  query: string,
  text: AppearanceText,
  hidden: readonly HiddenSetting[],
) {
  if (hidden.includes("mode")) return false;
  return only ? only === "Color" : matchesSetting(query, "mode", text.colorMode, text);
}

function fieldLabel(key: AppearanceTile | "mode", builder: boolean, text: AppearanceText) {
  if (key === "mode") return text.colorMode;
  return builder && key === "portfolio-theme" ? text.portfolioThemes : text.name(key);
}

function resolvePreviewMode(
  mode: AppearanceMode | undefined,
  inherited: "light" | "dark" | undefined,
  rootMode: string | null | undefined,
): "light" | "dark" {
  if (mode && mode !== "system") return mode;
  return inherited ?? (rootMode === "dark" ? "dark" : "light");
}

function appearanceTabs(
  active: Category | "Layout",
  includeEffects: boolean,
  layoutControls: ReactNode,
  selected = active,
  hasSettings: (label: Category) => boolean = () => true,
) {
  const available = categories.filter(
    ([label]) => (label !== "Effects" || includeEffects) && hasSettings(label),
  );
  const tabs = layoutControls ? [...available, ["Layout", Columns2] as const] : available;
  const current = tabs.some(([label]) => label === selected) ? selected : "Theme";
  return { current, tabs };
}

function appearanceDefaults(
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
  systemModeLabel: systemModeLabelProp,
  hidden = [],
  inheritedMode,
  values,
}: ControlledAppearanceOptionsProps) {
  const [active, setActive] = useState<Category | "Layout">("Theme");
  const orbitContainer = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const text = useAppearanceText();
  const categoryLabel = categoryLabelProp ?? text.categories;
  const modeName = (value: string) => text.name(value, "mode", value);
  const systemModeLabel = systemModeLabelProp ?? modeName("system");
  const query = only ? "" : search.trim().toLocaleLowerCase(text.locale);
  const scope = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode");
  const previewMode = resolvePreviewMode(mode, inheritedMode ?? scope?.mode, rootMode);
  const builder = navigation === "builder";
  const preset = { ...inheritedValues, ...appearanceDefaults(values, builder) };
  function field(key: AppearanceTile | "mode") {
    const control = choice(key);
    if (!renderField) return control;
    return renderField(key, fieldLabel(key, builder, text), control);
  }
  function choice(key: AppearanceTile | "mode") {
    if (key === "mode")
      return (
        <fieldset className="appearance-group" key={key}>
          <legend>{text.colorMode}</legend>
          <div className="appearance-options">
            {themeOptions.mode.map((value) => (
              <Button
                aria-label={`${text.mode}: ${value === "system" ? systemModeLabel : modeName(value)}`}
                aria-pressed={(mode ?? "system") === value}
                className="appearance-choice"
                key={value}
                onClick={() => onModeChange(value)}
                type="button"
                variant="unstyled"
              >
                <span
                  aria-hidden="true"
                  className="appearance-sample"
                  data-kind="mode"
                  data-value={value}
                >
                  <i />
                  <i />
                  <i />
                </span>
                <span>{value === "system" ? systemModeLabel : modeName(value)}</span>
              </Button>
            ))}
          </div>
        </fieldset>
      );
    return (
      <PreferenceField
        builder={builder}
        key={key}
        mode={previewMode}
        onValueChange={onValueChange}
        preference={key}
        selectedValue={values[key] ?? preset[key]}
      />
    );
  }
  if (typeof only === "object")
    return (
      <div className="appearance-visual-options">
        <div className="appearance-section">
          {only.filter((key) => !hidden.includes(key)).map(field)}
        </div>
      </div>
    );
  const { tabs, current } = appearanceTabs(
    active,
    includeOtherPreferences,
    layoutControls,
    activeCategory,
    (label) => hasVisibleSettings(label, builder, hidden),
  );
  const tabbed = navigation === "tabs" || builder;
  const showLayout = tabbed && !only && !query && current === "Layout";
  const showProcess = !only && !tabbed;
  const showMode = modeMatches(only, query, text, hidden);
  const effects = matchingEffects(query, text, hidden);
  const steps = categories.flatMap(([label, Icon]) => {
    if (only && label !== only) return [];
    if (!only && label === "Effects" && !includeOtherPreferences) return [];
    if (!only && !showProcess && !query && label !== current) return [];
    const title = categoryName(label, builder, text);
    const keys = categoryFields(label, builder, !!only, hidden).filter((key) =>
      matchesSetting(query, key, title, text),
    );
    const hasMode = (only ? label === "Color" : label === "Theme") && showMode;
    if (!keys.length && !hasMode && !(label === "Effects" && effects.length)) return [];
    return [
      {
        icon: <Icon aria-hidden="true" size={16} />,
        id: label,
        media: (
          <div className="appearance-section">
            {hasMode && field("mode")}
            {keys.map(field)}
            {label === "Effects" && effects.length > 0 && (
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
        ),
        title,
      },
    ];
  });
  return (
    <div className="appearance-visual-options">
      {!only && (
        <div className="appearance-tools">
          <div className="flex min-w-0 items-center gap-s">
            <SearchBar
              aria-label={text.search}
              clearLabel={text.clearSearch}
              inputClassName="rounded-md bg-transparent shadow-sm"
              onChange={(event) => setSearch(event.currentTarget.value)}
              onClear={() => setSearch("")}
              placeholder={text.searchPlaceholder}
              value={search}
            />
            {onReset && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    aria-label={text.reset}
                    onClick={onReset}
                    presentation="icon"
                    type="button"
                    variant="ghost"
                  >
                    <RotateCcw aria-hidden />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{text.reset}</TooltipContent>
              </Tooltip>
            )}
          </div>
          {!showProcess && (
            <fieldset
              aria-label={categoryLabel}
              className="appearance-categories"
              data-slot="appearance-categories"
            >
              {tabs.map(([label, Icon]) => {
                return (
                  <Button
                    aria-pressed={!query && current === label}
                    key={label}
                    onClick={() => {
                      setActive(label);
                      onCategoryChange?.(label);
                      setSearch("");
                    }}
                    type="button"
                    variant="unstyled"
                  >
                    <Icon aria-hidden="true" size={15} />
                    {categoryName(label, builder, text)}
                  </Button>
                );
              })}
            </fieldset>
          )}
        </div>
      )}
      {showLayout
        ? layoutControls
        : !steps.length && (
            <p className="text-sm text-muted-foreground" role="status">
              {text.empty}
            </p>
          )}
      {showProcess && navigation === "orbit" && steps.length > 0 ? (
        <div className="appearance-orbit" key={query} ref={orbitContainer}>
          <ScrollProcess
            container={orbitContainer}
            getStepLabel={(index, count) =>
              text.categoryStep.replace("{index}", `${index}`).replace("{count}", `${count}`)
            }
            label={categoryLabel}
            pinnedQuery="(min-width: 30rem) and (min-height: 30rem)"
            steps={steps}
            variant="continuous-orbit"
          />
        </div>
      ) : showProcess ? (
        <ScrollProcess key={query} label={categoryLabel} steps={steps} variant="sidebar" />
      ) : (
        steps.map(({ id, media, title }) => (
          <section className="grid min-w-0 gap-sm" key={id}>
            {query && (
              <Typography as="h3" variant="inherit">
                {title}
              </Typography>
            )}
            {media}
          </section>
        ))
      )}
    </div>
  );
}

/** Compatibility wrapper for personal appearance preferences. */
export function AppearanceOptions({
  companionLabels,
  includeOtherPreferences = true,
  onModeChange,
  onPreferenceChange,
  onReset,
}: {
  companionLabels?: CompanionSettingsLabels;
  includeOtherPreferences?: boolean;
  onModeChange?: (value: AppearanceMode) => void;
  onPreferenceChange?: PreferenceChange;
  onReset?: () => void;
} = {}) {
  const settings = useAppearanceSettings();
  const { hidden } = useContext(AppearanceConfigContext);
  return (
    <ControlledAppearanceOptions
      {...settings}
      hidden={hidden}
      includeOtherPreferences={includeOtherPreferences}
      onModeChange={onModeChange ?? settings.onModeChange}
      onReset={onReset ?? settings.onReset}
      onValueChange={(key, value) => {
        settings.onValueChange(key, value);
        onPreferenceChange?.(key);
      }}
      renderField={(key, _label, control) =>
        key === "companion" ? (
          <div className="grid gap-sm" key={key}>
            {control}
            <CompanionSettings labels={companionLabels} />
          </div>
        ) : (
          control
        )
      }
    />
  );
}
