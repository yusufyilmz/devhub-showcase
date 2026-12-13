"use client";

import {
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { cn } from "cn";
import { CodeXml, RotateCcw } from "lucide-react";

import { themeOptions } from "@shared/config/theme";
import { useThemeStore } from "@shared/runtime/user";
import {
  getPortfolioThemeAppearance,
  getPortfolioThemeVariables,
  type PortfolioTheme,
  portfolioThemes,
} from "@shared/types";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../cards";
import { Alert } from "../../core/alert";
import { CodeBlock } from "../../display/code";
import { Input } from "../../forms/input/Input";
import { Label as LibraryLabel } from "../../forms/label/label";
import { NativeSelect as LibraryNativeSelect } from "../../forms/native-select/native-select";
import { TextField } from "../../forms/text-field";
import { FlexBetween, FlexCol, FlexRow } from "../../layout/flex";
import { PortfolioPreview } from "../../sections/home-section/portfolio-preview";
import { AppearanceOptions } from "../../theme/appearance-options/AppearanceOptions";
import { companionAccentValue } from "../../theme/companion-accent";
import { Typography } from "../../typography";
import { themeCustomizerStyles } from "../customizers/styles";
import type {
  BrandOption,
  SelectOption,
  ShadowOption,
  SpacingOption,
  ThemeCustomizerOptions,
  ThemeCustomizerProps,
  ThemeOption,
} from "../customizers/types";

// export const themeOptions: SelectOption[] = [
//   { label: "Light", value: "light" },
//   { label: "Dark", value: "dark" },
//   { label: "System", value: "system" },
// ];

export const brandOptions: SelectOption[] = themeOptions.brand.map((value) => ({
  label: value,
  value,
}));

export const portfolioThemeOptions: SelectOption[] = [
  { label: "Page default", value: "" },
  ...portfolioThemes.map((theme) => ({ label: theme.name, value: theme.id })),
];

export const borderOptions: SelectOption[] = themeOptions.border.map((value) => ({
  label: value,
  value,
}));

export const shadowOptions: SelectOption[] = themeOptions.shadow.map((value) => ({
  label: value,
  value,
}));

export const spacingOptions: SelectOption[] = themeOptions.spacing.map((value) => ({
  label: value,
  value,
}));

export const radiusOptions: SelectOption[] = themeOptions.radius.map((value) => ({
  label: value,
  value,
}));

export const transitionOptions: SelectOption[] = themeOptions.transition.map((value) => ({
  label: value,
  value,
}));

export const scaleOptions: SelectOption[] = [
  { label: "90% (Compact)", value: "90" },
  { label: "95% (Small)", value: "95" },
  { label: "100% (Default)", value: "100" },
  { label: "105% (Large)", value: "105" },
  { label: "110% (Extra Large)", value: "110" },
];

function SelectField({ label, value, options, onChange }: ThemeCustomizerOptions) {
  const id = useId();
  return (
    <div className={themeCustomizerStyles.element1}>
      <LibraryLabel className={themeCustomizerStyles.element2} htmlFor={id}>
        {label}
      </LibraryLabel>
      <LibraryNativeSelect
        className={themeCustomizerStyles.element3}
        id={id}
        onChange={(e) => onChange(e.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </LibraryNativeSelect>
    </div>
  );
}

function PreferenceSelect({
  label,
  preference,
}: {
  label: string;
  preference: keyof typeof themeOptions;
}) {
  const value = useThemeStore((state) => state.themePreferences[preference] ?? "");
  return (
    <SelectField
      label={label}
      onChange={(next) => {
        if (!next) {
          useThemeStore.setState((state) => ({
            themePreferences: Object.fromEntries(
              Object.entries(state.themePreferences).filter(([name]) => name !== preference),
            ),
          }));
          return;
        }
        useThemeStore.getState().setThemePreferences({ [preference]: next });
      }}
      options={[
        { label: "Page default", value: "" },
        ...themeOptions[preference].map((item) => ({ label: item, value: item })),
      ]}
      value={value}
    />
  );
}

function CustomizerGroup({
  children,
  description,
  title,
}: {
  children: ReactNode;
  description: string;
  title: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <FlexCol gap="md">{children}</FlexCol>
      </CardContent>
    </Card>
  );
}

const documentPreferences = [
  "font",
  "weight",
  "tracking",
  "font-size",
  "line-height",
  "blur",
  "opacity",
  "animation",
  "perspective",
  "container",
  "gradient",
] as const;

function applyStoredPreferences(
  root: HTMLElement,
  preferences: ReturnType<typeof useThemeStore.getState>["themePreferences"],
) {
  if (preferences.companion) {
    root.dataset.companion = preferences.companion;
    root.style.setProperty("--companion-accent", companionAccentValue(preferences.companion));
  }
  for (const key of documentPreferences) {
    const value = preferences[key];
    if (value) root.setAttribute(`data-${key}`, value);
  }
}

function defaultAttribute(key: string, fallback: string) {
  return typeof document === "undefined"
    ? fallback
    : (document.documentElement.getAttribute(`data-${key}`) ?? fallback);
}

export function ThemeCustomizer({
  className,
  presentation = "fields",
  onThemeChange,
  onBrandChange,
  onBorderChange,
  onShadowChange,
  onSpacingChange,
  onRadiusChange,
  onTransitionChange,
  showPreview = true,
  showCode = true,
  showReset = true,
  ...props
}: ThemeCustomizerProps) {
  const preferences = useThemeStore((state) => state.themePreferences);
  const activeMode = useThemeStore((state) => state.activeMode);
  const theme = activeMode ?? "system";
  const setTheme = (value: ThemeOption) => useThemeStore.getState().setActiveMode(value);
  const { border, brand, portfolioTheme, radius, shadow, spacing, transition } =
    inspectorPreferences(preferences);
  const setBrand = (value: BrandOption) =>
    useThemeStore.getState().setThemePreferences({ brand: value });
  const setBorder = (value: string) =>
    useThemeStore.getState().setThemePreferences({ border: value });
  const setShadow = (value: ShadowOption) =>
    useThemeStore.getState().setThemePreferences({ shadow: value });
  const setSpacing = (value: SpacingOption) =>
    useThemeStore.getState().setThemePreferences({ spacing: value });
  const setRadius = (value: string) =>
    useThemeStore.getState().setThemePreferences({ radius: value });
  const setTransition = (value: string) =>
    useThemeStore.getState().setThemePreferences({ transition: value });
  const setPortfolioTheme = (value: string) => {
    if (!value) {
      useThemeStore.setState((state) => ({
        themePreferences: Object.fromEntries(
          Object.entries(state.themePreferences).filter(([name]) => name !== "portfolio-theme"),
        ),
      }));
      return;
    }
    useThemeStore.getState().setThemePreferences({
      ...getPortfolioThemeAppearance(value as PortfolioTheme),
      "portfolio-theme": value,
    });
  };
  const [showCodePanel, setShowCodePanel] = useState(showCode);
  const view = useInspectorPresentation(presentation);
  const rootRef = useRef<HTMLDivElement>(null);

  useInspectorTheme(rootRef, {
    activeMode,
    border,
    portfolioTheme,
    preferences,
    radius,
    shadow,
    spacing,
    theme,
    transition,
  });

  const handleThemeChange = (newTheme: ThemeOption) => {
    setTheme(newTheme);
    onThemeChange?.(newTheme);
  };

  const handleBrandChange = (newBrand: BrandOption) => {
    setBrand(newBrand);
    onBrandChange?.(newBrand);
  };

  const handleBorderChange = (newBorder: string) => {
    setBorder(newBorder);
    onBorderChange?.(newBorder);
  };

  const handleShadowChange = (newShadow: ShadowOption) => {
    setShadow(newShadow);
    onShadowChange?.(newShadow);
  };

  const handleSpacingChange = (newSpacing: SpacingOption) => {
    setSpacing(newSpacing);
    onSpacingChange?.(newSpacing);
  };

  const handleRadiusChange = (newRadius: string) => {
    setRadius(newRadius);
    onRadiusChange?.(newRadius);
  };

  const handleTransitionChange = (newTransition: string) => {
    setTransition(newTransition);
    onTransitionChange?.(newTransition);
  };

  const resetToDefaults = () => {
    setTheme("system");
    useThemeStore.setState(({ themePreferences: { theme: _, ...rest } }) => ({
      themePreferences: rest,
    }));
    setBrand("white");
    setBorder("base");
    setShadow("soft");
    setSpacing("comfortable");
    setRadius("base");
    setTransition("smooth");
    setPortfolioTheme("");
  };

  const generateCode = () => {
    const mode =
      theme === "system"
        ? 'matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"'
        : JSON.stringify(theme);
    return `// Theme Configuration
const themeConfig = {
  mode: ${mode},
  theme: "${preferences.theme ?? defaultAttribute("theme", "platform")}",
  brand: "${brand}",
  "icon-color": "${preferences["icon-color"] ?? defaultAttribute("icon-color", "inherit")}",
  border: "${border}",
  shadow: "${shadow}",
  spacing: "${spacing}",
  radius: "${radius}",
  transition: "${transition}",
  "portfolio-theme": "${portfolioTheme}"
}

// Apply to document
Object.entries(themeConfig).forEach(([key, value]) => {
  document.documentElement.setAttribute('data-' + key, value)
})
document.documentElement.classList.toggle("dark", themeConfig.mode === "dark")`;
  };

  if (view.visual) {
    const notifyPreferenceChange = (preference: string) => {
      const current = inspectorPreferences(useThemeStore.getState().themePreferences);
      const callbacks: Partial<Record<string, () => void>> = {
        border: () => onBorderChange?.(current.border),
        brand: () => onBrandChange?.(current.brand),
        radius: () => onRadiusChange?.(current.radius),
        shadow: () => onShadowChange?.(current.shadow),
        spacing: () => onSpacingChange?.(current.spacing),
        transition: () => onTransitionChange?.(current.transition),
      };
      callbacks[preference]?.();
    };
    return (
      <VisualThemeCustomizer
        className={className}
        editableFields={view.openFields}
        generatedCode={generateCode()}
        onModeChange={handleThemeChange}
        onPreferenceChange={notifyPreferenceChange}
        onReset={resetToDefaults}
        previewTheme={portfolioThemes.find(({ id }) => id === portfolioTheme)?.id}
        rootRef={rootRef}
        showCode={showCodePanel}
        showPreview={showPreview}
        showReset={showReset}
      />
    );
  }

  return (
    <div className={cn(themeCustomizerStyles.themeCustomizer, className)} {...props} ref={rootRef}>
      {/* Header */}
      <FlexBetween wrap>
        <div>
          <Typography className={themeCustomizerStyles.element4} variant="h2">
            Theme Customizer
          </Typography>
          <Typography className={themeCustomizerStyles.element5} variant="body1">
            Customize your design system's appearance and behavior
          </Typography>
        </div>
        <FlexRow gap="sm" wrap>
          {view.toggle}
          {showCode && (
            <StudioButton
              aria-expanded={showCodePanel}
              onClick={() => setShowCodePanel(!showCodePanel)}
              startIcon={<CodeXml />}
              variant="outline"
            >
              {showCodePanel ? "Hide Code" : "Show Code"}
            </StudioButton>
          )}
          {showReset && (
            <StudioButton onClick={resetToDefaults} startIcon={<RotateCcw />} variant="outline">
              Reset
            </StudioButton>
          )}
        </FlexRow>
      </FlexBetween>

      <FlexRow align="start" gap="lg" wrap>
        {/* Controls */}
        <FlexCol className={themeCustomizerStyles.element6} gap="lg">
          <CustomizerGroup description="Color mode, palette, theme, and companion" title="Color">
            <FlexRow gap="md" wrap>
              <div className={themeCustomizerStyles.element7}>
                <SelectField
                  label="Color mode"
                  onChange={(value) => handleThemeChange(value as ThemeOption)}
                  options={themeOptions.mode.map((value) => ({
                    label: value,
                    value,
                  }))}
                  value={theme}
                />
              </div>
              <div className={themeCustomizerStyles.element8}>
                <SelectField
                  label="Palette"
                  onChange={(value) => handleBrandChange(value as BrandOption)}
                  options={brandOptions}
                  value={brand}
                />
              </div>
            </FlexRow>
            <PreferenceSelect label="Interface theme" preference="theme" />
            <SelectField
              label="Theme"
              onChange={setPortfolioTheme}
              options={portfolioThemeOptions}
              value={portfolioTheme}
            />
            <PreferenceSelect label="Icon color" preference="icon-color" />
            <PreferenceSelect label="Companion" preference="companion" />
          </CustomizerGroup>
          <CustomizerGroup description="Typeface, weight, and tracking" title="Font">
            <PreferenceSelect label="Font" preference="font" />
            <PreferenceSelect label="Weight" preference="weight" />
            <PreferenceSelect label="Tracking" preference="tracking" />
          </CustomizerGroup>
          <CustomizerGroup description="Type size, spacing, and corners" title="Size">
            <PreferenceSelect label="Font size" preference="font-size" />
            <PreferenceSelect label="Line height" preference="line-height" />
            <PreferenceSelect label="Scale" preference="scale" />
            <FlexRow gap="md" wrap>
              <div className={themeCustomizerStyles.element12}>
                <SelectField
                  label="Spacing"
                  onChange={(value) => handleSpacingChange(value as SpacingOption)}
                  options={spacingOptions}
                  value={spacing}
                />
              </div>
              <div className={themeCustomizerStyles.element13}>
                <SelectField
                  label="Corners"
                  onChange={(value) => handleRadiusChange(value)}
                  options={radiusOptions}
                  value={radius}
                />
              </div>
            </FlexRow>
          </CustomizerGroup>
          <CustomizerGroup description="Borders, shadows, and clarity" title="Surface">
            <FlexRow gap="md" wrap>
              <div className={themeCustomizerStyles.element9}>
                <SelectField
                  label="Border"
                  onChange={handleBorderChange}
                  options={borderOptions}
                  value={border}
                />
              </div>
              <div className={themeCustomizerStyles.element10}>
                <SelectField
                  label="Shadow"
                  onChange={(value) => handleShadowChange(value as ShadowOption)}
                  options={shadowOptions}
                  value={shadow}
                />
              </div>
            </FlexRow>
            <PreferenceSelect label="Blur" preference="blur" />
            <PreferenceSelect label="Opacity" preference="opacity" />
          </CustomizerGroup>
          <CustomizerGroup description="Animation and depth" title="Motion">
            <SelectField
              label="Transition"
              onChange={handleTransitionChange}
              options={transitionOptions}
              value={transition}
            />
            <PreferenceSelect label="Animation" preference="animation" />
            <PreferenceSelect label="Perspective" preference="perspective" />
          </CustomizerGroup>

          {/* Component Preview */}
          {showPreview && (
            <Card>
              <CardHeader>
                <CardTitle>Component Preview</CardTitle>
                <CardDescription>See how your theme looks with real components</CardDescription>
              </CardHeader>
              <CardContent>
                <FlexCol gap="md">
                  {/* Buttons */}
                  <div>
                    <Typography className={themeCustomizerStyles.element14} variant="h6">
                      Buttons
                    </Typography>
                    <FlexRow gap="sm" wrap>
                      <Button variant="default">Default</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="destructive">Destructive</Button>
                    </FlexRow>
                  </div>

                  {/* Cards */}
                  <div>
                    <Typography className={themeCustomizerStyles.element15} variant="h6">
                      Cards
                    </Typography>
                    <FlexRow gap="md" wrap>
                      <Card className={themeCustomizerStyles.element16}>
                        <Typography variant="h6">Card Title</Typography>
                        <Typography className={themeCustomizerStyles.element17} variant="body2">
                          This is a sample card with your theme applied.
                        </Typography>
                      </Card>
                      <Card className={themeCustomizerStyles.element18}>
                        <Typography variant="h6">Elevated Card</Typography>
                        <Typography className={themeCustomizerStyles.element19} variant="body2">
                          This card has enhanced shadows.
                        </Typography>
                      </Card>
                    </FlexRow>
                  </div>

                  {/* Form Elements */}
                  <div>
                    <Typography className={themeCustomizerStyles.element20} variant="h6">
                      Form Elements
                    </Typography>
                    <FlexCol className={themeCustomizerStyles.element21} gap="sm">
                      <Input placeholder="Enter your name..." />
                      <TextField placeholder="Enter a message..." />
                      <Button className={themeCustomizerStyles.element22} variant="outline">
                        Submit
                      </Button>
                    </FlexCol>
                  </div>

                  {/* Alerts */}
                  <div>
                    <Typography className={themeCustomizerStyles.element23} variant="h6">
                      Alerts
                    </Typography>
                    <FlexCol gap="sm">
                      <Alert variant="default">
                        <Typography variant="body2">This is a default alert.</Typography>
                      </Alert>
                      <Alert variant="destructive">
                        <Typography variant="body2">This is a destructive alert.</Typography>
                      </Alert>
                    </FlexCol>
                  </div>
                </FlexCol>
              </CardContent>
            </Card>
          )}
        </FlexCol>

        {/* Code Panel */}
        {showCodePanel && (
          <Card className={themeCustomizerStyles.element24}>
            <CardHeader>
              <CardTitle>Generated Code</CardTitle>
              <CardDescription>Copy this code to apply your theme</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className={themeCustomizerStyles.element25}>
                <code>{generateCode()}</code>
              </pre>
              <Button
                className={themeCustomizerStyles.element26}
                onClick={() => navigator.clipboard.writeText(generateCode())}
                size="sm"
                variant="outline"
              >
                📋 Copy Code
              </Button>
            </CardContent>
          </Card>
        )}
      </FlexRow>
    </div>
  );
}

function inspectorPreferences(
  preferences: ReturnType<typeof useThemeStore.getState>["themePreferences"],
) {
  const brand = (preferences.brand ?? defaultAttribute("brand", "white")) as BrandOption;
  const border = preferences.border ?? defaultAttribute("border", "base");
  const shadow = (preferences.shadow ?? defaultAttribute("shadow", "soft")) as ShadowOption;
  const spacing = (preferences.spacing ??
    defaultAttribute("spacing", "comfortable")) as SpacingOption;
  const radius = preferences.radius ?? defaultAttribute("radius", "base");
  const transition = preferences.transition ?? defaultAttribute("transition", "smooth");
  const portfolioTheme = preferences["portfolio-theme"] ?? "";
  return { border, brand, portfolioTheme, radius, shadow, spacing, transition };
}

function previewColors(
  root: HTMLElement,
  shell: HTMLElement | null,
  preferences: ReturnType<typeof useThemeStore.getState>["themePreferences"],
) {
  const restore: (() => void)[] = [];
  for (const key of ["theme", "brand", "icon-color", "shadow"] as const) {
    const attribute = `data-${key}`;
    const value = preferences[key] ?? shell?.getAttribute(attribute);
    if (!value) continue;
    for (const element of shell ? [root, shell] : [root]) {
      const previous = element.getAttribute(attribute);
      element.setAttribute(attribute, value);
      restore.push(() => {
        if (previous !== null) element.setAttribute(attribute, previous);
        else element.removeAttribute(attribute);
      });
    }
  }
  return () => restore.forEach((reset) => reset());
}

function useInspectorTheme(
  rootRef: RefObject<HTMLDivElement | null>,
  {
    activeMode,
    border,
    portfolioTheme,
    preferences,
    radius,
    shadow,
    spacing,
    theme,
    transition,
  }: {
    activeMode: ReturnType<typeof useThemeStore.getState>["activeMode"];
    border: string;
    portfolioTheme: string;
    preferences: ReturnType<typeof useThemeStore.getState>["themePreferences"];
    radius: string;
    shadow: string;
    spacing: string;
    theme: ThemeOption;
    transition: string;
  },
) {
  // Storybook pins data-mode on the preview shell, which overrides the document.
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const preview = rootRef.current?.closest<HTMLElement>(
      '[data-mode="dark"], [data-mode="light"]',
    );
    const shell = preview && preview !== root ? preview : null;
    const previousMode = shell?.getAttribute("data-mode") ?? null;
    const previousDark = shell?.classList.contains("dark") ?? false;
    const previousPortfolioTheme = root.getAttribute("data-portfolio-theme");
    const portfolioVariables = portfolioTheme
      ? getPortfolioThemeVariables(portfolioTheme as PortfolioTheme)
      : null;
    const previousPortfolioVariables = Object.fromEntries(
      Object.keys(getPortfolioThemeVariables()).map((name) => [
        name,
        root.style.getPropertyValue(name),
      ]),
    );
    const applyMode = () => {
      const systemMode = media.matches ? "dark" : "light";
      const resolved = activeMode === null && shell ? previousMode : null;
      const mode = resolved ?? (theme === "system" ? systemMode : theme);
      for (const element of shell ? [root, shell] : [root]) {
        element.setAttribute("data-mode", mode);
        element.classList.toggle("dark", mode === "dark");
      }
    };
    applyMode();
    media.addEventListener("change", applyMode);
    const restoreColors = previewColors(root, shell, preferences);
    root.setAttribute("data-border", border);
    root.setAttribute("data-shadow", shadow);
    root.setAttribute("data-spacing", spacing);
    root.setAttribute("data-radius", radius);
    root.setAttribute("data-transition", transition);
    if (portfolioVariables) {
      root.dataset.portfolioTheme = portfolioTheme;
      for (const [name, variable] of Object.entries(portfolioVariables))
        root.style.setProperty(name, variable);
    }
    applyStoredPreferences(root, preferences);

    return () => {
      media.removeEventListener("change", applyMode);
      restoreColors();
      if (shell) {
        if (previousMode === null) shell.removeAttribute("data-mode");
        else shell.setAttribute("data-mode", previousMode);
        shell.classList.toggle("dark", previousDark);
      }
      if (previousPortfolioTheme) root.dataset.portfolioTheme = previousPortfolioTheme;
      else root.removeAttribute("data-portfolio-theme");
      for (const [name, variable] of Object.entries(previousPortfolioVariables)) {
        if (variable) root.style.setProperty(name, variable);
        else root.style.removeProperty(name);
      }
    };
  }, [
    activeMode,
    theme,
    border,
    shadow,
    spacing,
    radius,
    transition,
    portfolioTheme,
    preferences,
    rootRef,
  ]);
}

function useInspectorPresentation(presentation: ThemeCustomizerProps["presentation"]) {
  const [showFields, setShowFields] = useState(false);
  return {
    openFields: () => setShowFields(true),
    toggle:
      presentation === "visual" ? (
        <Button onClick={() => setShowFields(false)} type="button" variant="outline">
          Show visual options
        </Button>
      ) : null,
    visual: presentation === "visual" && !showFields,
  };
}

function VisualThemeCustomizer({
  className,
  editableFields,
  generatedCode,
  onModeChange,
  onPreferenceChange,
  onReset,
  previewTheme,
  rootRef,
  showCode,
  showPreview,
  showReset,
}: {
  className?: string;
  editableFields: () => void;
  generatedCode: string;
  onModeChange: (mode: ThemeOption) => void;
  onPreferenceChange: (preference: string) => void;
  onReset: () => void;
  previewTheme?: PortfolioTheme;
  rootRef: Ref<HTMLDivElement>;
  showCode: boolean;
  showPreview: boolean;
  showReset: boolean;
}) {
  return (
    <div className={cn("@container grid min-w-0 gap-md", className)} ref={rootRef}>
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <h2 className="font-semibold text-lg">Theme Customizer</h2>
        <div className="flex flex-wrap gap-xs">
          <Button onClick={editableFields} type="button" variant="outline">
            Show select fields
          </Button>
          {showReset ? (
            <Button onClick={onReset} type="button" variant="outline">
              Reset
            </Button>
          ) : null}
        </div>
      </div>
      <div className="grid min-w-0 gap-md @min-[760px]:grid-cols-2">
        {showPreview ? (
          <PortfolioPreview anchorId="" controls={false} themeOverride={previewTheme} />
        ) : null}
        <div className="grid max-h-[480px] min-w-0 overflow-y-auto rounded-xl border border-border bg-card p-sm">
          <AppearanceOptions
            includeOtherPreferences={false}
            onModeChange={onModeChange}
            onPreferenceChange={onPreferenceChange}
          />
        </div>
      </div>
      {showCode ? (
        <section aria-label="Generated code">
          <CodeBlock className="whitespace-pre" tabIndex={0}>
            {generatedCode}
          </CodeBlock>
        </section>
      ) : null}
    </div>
  );
}

export type {
  BrandOption,
  ScaleOption,
  ShadowOption,
  SpacingOption,
  ThemeCustomizerProps,
  ThemeOption,
} from "../customizers/types";
