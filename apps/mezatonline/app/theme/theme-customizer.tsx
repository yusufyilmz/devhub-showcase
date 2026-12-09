"use client";

import {
  type ReactElement,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import { Textarea } from "@shared/ui/textarea";
import { Check, CodeXml, Palette, RotateCcw, X } from "lucide-react";
import { useTheme } from "next-themes";

import { themeOptions } from "@/app/runtime/storage";
import { useThemeStore } from "@/app/runtime/user";

import { Alert, AlertDescription } from "../components/alert";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/card";
import { DecorativeIcon } from "../components/decorative-icon";
import { Input } from "../components/input";
import { Label } from "../components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/sheet";
import { Switch } from "../components/switch";
import { type Appearance, defaultAppearance, palettes, radii } from "../lib/appearance";
import {
  parseAppearance,
  readAppearanceSnapshot,
  saveAppearance,
  subscribeAppearance,
} from "../lib/appearance-client";
import {
  applyThemePreferences,
  clearThemePreference,
  clearThemePreferences,
} from "../lib/apply-theme-preferences";
import { collectUiThemeSettings, useThemePersistence } from "./theme-persistence";

type PreferenceKey = Exclude<keyof typeof themeOptions, "brand" | "radius" | "theme">;

export type ThemeCustomizerLabels = {
  appearance: string;
  auctionBadge: string;
  close: string;
  colorPalette: string;
  copied: string;
  copyCss: string;
  copyManual: string;
  cornerRadius: string;
  cssAria: string;
  customizerDescription: string;
  customizerTitle: string;
  dark: string;
  details: string;
  hideCss: string;
  light: string;
  livePreview: string;
  mouseCircle: string;
  mouseCircleDescription: string;
  pageDefault: string;
  placeBid: string;
  previewLead: string;
  prefs: Record<PreferenceKey, string>;
  preview: {
    alertDefault: string;
    alertDestructive: string;
    buttons: string;
    alerts: string;
    default: string;
    destructive: string;
    forms: string;
    ghost: string;
    inputPlaceholder: string;
    outline: string;
    secondary: string;
  };
  previewDescription: string;
  reset: string;
  sections: {
    color: { description: string; title: string };
    effects: { description: string; title: string };
    font: { description: string; title: string };
    motion: { description: string; title: string };
    size: { description: string; title: string };
    surface: { description: string; title: string };
  };
  showCss: string;
  system: string;
  trigger: string;
};

const defaultSnapshot = `${defaultAppearance.palette}/${defaultAppearance.radius}/${defaultAppearance.mouseCircle ? "on" : "off"}`;

const exportTokens = [
  "background",
  "foreground",
  "surface",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "destructive-foreground",
  "border",
  "input",
  "ring",
  "radius",
  "sidebar",
  "sidebar-foreground",
  "sidebar-primary",
  "sidebar-primary-foreground",
  "sidebar-accent",
  "sidebar-accent-foreground",
  "sidebar-border",
  "sidebar-ring",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "brand-accent",
  "brand-highlight",
  "brand-highlight-foreground",
];

function formatOption(option: string) {
  return option
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getThemeCss(mode: string) {
  const style = getComputedStyle(document.documentElement);
  const variables = exportTokens.map(
    (name) => `  --${name}: ${style.getPropertyValue(`--${name}`).trim()};`,
  );
  return [
    ":root {",
    `  color-scheme: ${mode === "system" ? "light dark" : mode};`,
    ...variables,
    "}",
  ].join("\n");
}

function CustomizerSection({
  children,
  description,
  title,
}: {
  children: ReactNode;
  description: string;
  title: string;
}) {
  return (
    <Card className="gap-4 py-4">
      <CardHeader className="px-4 pb-0">
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 px-4">{children}</CardContent>
    </Card>
  );
}

function PreferenceSelect({
  label,
  onChange,
  options,
  pageDefaultLabel,
  value,
}: {
  label: string;
  onChange: (next: string) => void;
  options: readonly string[];
  pageDefaultLabel: string;
  value: string;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Select onValueChange={onChange} value={value || "__default"}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={pageDefaultLabel} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__default">{pageDefaultLabel}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {formatOption(option)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function ThemeCustomizer({
  labels,
  trigger,
}: {
  labels: ThemeCustomizerLabels;
  trigger?: ReactElement;
}) {
  const { theme = "system", setTheme } = useTheme();

  const snapshot = useSyncExternalStore(
    subscribeAppearance,
    readAppearanceSnapshot,
    () => defaultSnapshot,
  );
  const appearance = parseAppearance(snapshot);
  const { mouseCircle, palette, radius } = appearance;
  const preferences = useThemeStore((state) => state.themePreferences);
  const setThemePreferences = useThemeStore((state) => state.setThemePreferences);
  const themePersistence = useThemePersistence();
  const persistSettings = useCallback(() => {
    if (!themePersistence?.persist) return;
    themePersistence.persist(collectUiThemeSettings())?.catch(() => undefined);
  }, [themePersistence]);
  const [css, setCss] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const modes = [
    { id: "light", label: labels.light },
    { id: "dark", label: labels.dark },
    { id: "system", label: labels.system },
  ] as const;

  useEffect(() => {
    useThemeStore.persist.rehydrate()?.catch(() => undefined);
  }, []);

  useEffect(() => {
    applyThemePreferences(preferences);
  }, [preferences]);

  function updateAppearance(next: Partial<Appearance>) {
    saveAppearance({ mouseCircle, palette, radius, ...next });
    setCss("");
    setCopyStatus("");
    persistSettings();
  }

  function updateMode(next: string) {
    setTheme(next);
    useThemeStore.getState().setActiveMode(next as "dark" | "light" | "system");
    setCss("");
    setCopyStatus("");
    persistSettings();
  }

  function setPreference(key: PreferenceKey, raw: string) {
    if (raw === "__default" || !raw) {
      useThemeStore.setState((state) => ({
        themePreferences: Object.fromEntries(
          Object.entries(state.themePreferences).filter(([name]) => name !== key),
        ),
      }));
      clearThemePreference(key);
      persistSettings();
      return;
    }
    setThemePreferences({ [key]: raw });
    persistSettings();
  }

  async function copyCss() {
    try {
      await navigator.clipboard.writeText(css);
      setCopyStatus(labels.copied);
    } catch {
      setCopyStatus(labels.copyManual);
    }
  }

  function resetAll() {
    saveAppearance(defaultAppearance);
    updateMode("system");
    useThemeStore.setState({ activeMode: null, themePreferences: {} });
    clearThemePreferences();
    setCss("");
    setCopyStatus("");
    persistSettings();
  }

  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) {
          setCss("");
          setCopyStatus("");
        }
      }}
    >
      <SheetTrigger asChild>
        {trigger ?? (
          <Button size="sm" type="button" variant="outline">
            <DecorativeIcon icon={Palette} /> {labels.trigger}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        className="w-full gap-0 overflow-y-auto motion-reduce:animate-none sm:max-w-md"
        showCloseButton={false}
      >
        <SheetHeader className="relative border-b p-5 pr-16">
          <SheetTitle>{labels.customizerTitle}</SheetTitle>
          <SheetDescription>{labels.customizerDescription}</SheetDescription>
          <SheetClose asChild>
            <Button
              aria-label={labels.close}
              className="absolute top-4 right-4"
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <X aria-hidden="true" />
            </Button>
          </SheetClose>
        </SheetHeader>
        <div className="grid gap-5 p-5">
          <CustomizerSection
            description={labels.sections.color.description}
            title={labels.sections.color.title}
          >
            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-semibold">{labels.colorPalette}</legend>
              <div className="grid grid-cols-2 gap-2">
                {palettes.map(({ id, label }) => (
                  <Button
                    aria-pressed={palette === id}
                    className="h-auto min-h-14 justify-start gap-2 whitespace-normal px-2 text-left text-xs"
                    key={id}
                    onClick={() => updateAppearance({ palette: id })}
                    type="button"
                    variant="outline"
                  >
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 overflow-hidden rounded-sm border"
                      data-brand={id}
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span className="h-5 w-2.5 bg-primary" />
                      <span className="h-5 w-2.5 bg-[var(--brand-highlight)]" />
                    </span>
                    <span className="flex-1">{label}</span>
                    {palette === id && <Check aria-hidden="true" className="text-primary" />}
                  </Button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">{labels.appearance}</legend>
              <div className="grid grid-cols-3 gap-2">
                {modes.map(({ id, label }) => (
                  <Button
                    aria-pressed={theme === id}
                    key={id}
                    onClick={() => updateMode(id)}
                    type="button"
                    variant={theme === id ? "default" : "outline"}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </fieldset>
            <PreferenceSelect
              label={labels.prefs.accent}
              onChange={(next) => setPreference("accent", next)}
              options={themeOptions.accent}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.accent ?? ""}
            />
          </CustomizerSection>

          <CustomizerSection
            description={labels.sections.font.description}
            title={labels.sections.font.title}
          >
            <PreferenceSelect
              label={labels.prefs.font}
              onChange={(next) => setPreference("font", next)}
              options={themeOptions.font}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.font ?? ""}
            />
            <PreferenceSelect
              label={labels.prefs["font-size"]}
              onChange={(next) => setPreference("font-size", next)}
              options={themeOptions["font-size"]}
              pageDefaultLabel={labels.pageDefault}
              value={preferences["font-size"] ?? ""}
            />
            <PreferenceSelect
              label={labels.prefs.scale}
              onChange={(next) => setPreference("scale", next)}
              options={themeOptions.scale}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.scale ?? ""}
            />
          </CustomizerSection>

          <CustomizerSection
            description={labels.sections.size.description}
            title={labels.sections.size.title}
          >
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">{labels.cornerRadius}</legend>
              <div className="grid grid-cols-3 gap-2">
                {radii.map(({ id, label }) => (
                  <Button
                    aria-pressed={radius === id}
                    key={id}
                    onClick={() => updateAppearance({ radius: id })}
                    type="button"
                    variant={radius === id ? "default" : "outline"}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </fieldset>
            <PreferenceSelect
              label={labels.prefs.spacing}
              onChange={(next) => setPreference("spacing", next)}
              options={themeOptions.spacing}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.spacing ?? ""}
            />
            <PreferenceSelect
              label={labels.prefs.container}
              onChange={(next) => setPreference("container", next)}
              options={themeOptions.container}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.container ?? ""}
            />
          </CustomizerSection>

          <CustomizerSection
            description={labels.sections.surface.description}
            title={labels.sections.surface.title}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <PreferenceSelect
                label={labels.prefs.border}
                onChange={(next) => setPreference("border", next)}
                options={themeOptions.border}
                pageDefaultLabel={labels.pageDefault}
                value={preferences.border ?? ""}
              />
              <PreferenceSelect
                label={labels.prefs.shadow}
                onChange={(next) => setPreference("shadow", next)}
                options={themeOptions.shadow}
                pageDefaultLabel={labels.pageDefault}
                value={preferences.shadow ?? ""}
              />
            </div>
            <PreferenceSelect
              label={labels.prefs.blur}
              onChange={(next) => setPreference("blur", next)}
              options={themeOptions.blur}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.blur ?? ""}
            />
          </CustomizerSection>

          <CustomizerSection
            description={labels.sections.motion.description}
            title={labels.sections.motion.title}
          >
            <PreferenceSelect
              label={labels.prefs.transition}
              onChange={(next) => setPreference("transition", next)}
              options={themeOptions.transition}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.transition ?? ""}
            />
            <PreferenceSelect
              label={labels.prefs.animation}
              onChange={(next) => setPreference("animation", next)}
              options={themeOptions.animation}
              pageDefaultLabel={labels.pageDefault}
              value={preferences.animation ?? ""}
            />
          </CustomizerSection>

          <CustomizerSection
            description={labels.sections.effects.description}
            title={labels.sections.effects.title}
          >
            <div className="flex items-center justify-between gap-3 rounded-lg border border-input px-3 py-2">
              <div className="grid gap-0.5">
                <Label htmlFor="mouse-circle-toggle">{labels.mouseCircle}</Label>
                <p className="text-xs text-muted-foreground">{labels.mouseCircleDescription}</p>
              </div>
              <Switch
                checked={mouseCircle}
                id="mouse-circle-toggle"
                onCheckedChange={(checked) => updateAppearance({ mouseCircle: checked })}
              />
            </div>
          </CustomizerSection>

          <Card className="gap-3 py-4">
            <CardHeader className="px-4 pb-0">
              <CardTitle className="text-base">{labels.livePreview}</CardTitle>
              <CardDescription>{labels.previewDescription}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 px-4">
              <div className="grid gap-2 rounded-xl border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">{labels.auctionBadge}</h3>
                  <Badge className="bg-[var(--brand-highlight)] text-[var(--brand-highlight-foreground)]">
                    {labels.auctionBadge}
                  </Badge>
                </div>
                <p className="font-[family-name:var(--font-display)] text-xl">
                  {labels.previewLead}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground">
                    {labels.placeBid}
                  </span>
                  <span className="rounded-md bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground">
                    {labels.details}
                  </span>
                </div>
              </div>
              <div className="grid gap-2">
                <p className="text-sm font-semibold">{labels.preview.buttons}</p>
                <div className="flex flex-wrap gap-2">
                  <Button type="button">{labels.preview.default}</Button>
                  <Button type="button" variant="secondary">
                    {labels.preview.secondary}
                  </Button>
                  <Button type="button" variant="outline">
                    {labels.preview.outline}
                  </Button>
                  <Button type="button" variant="ghost">
                    {labels.preview.ghost}
                  </Button>
                  <Button type="button" variant="destructive">
                    {labels.preview.destructive}
                  </Button>
                </div>
              </div>
              <div className="grid gap-2">
                <p className="text-sm font-semibold">{labels.preview.forms}</p>
                <Input placeholder={labels.preview.inputPlaceholder} readOnly />
              </div>
              <div className="grid gap-2">
                <p className="text-sm font-semibold">{labels.preview.alerts}</p>
                <Alert>
                  <AlertDescription>{labels.preview.alertDefault}</AlertDescription>
                </Alert>
                <Alert variant="destructive">
                  <AlertDescription>{labels.preview.alertDestructive}</AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button
              aria-expanded={Boolean(css)}
              onClick={() => {
                setCss(css ? "" : getThemeCss(theme));
                setCopyStatus("");
              }}
              type="button"
              variant="outline"
            >
              <CodeXml aria-hidden="true" /> {css ? labels.hideCss : labels.showCss}
            </Button>
            <Button onClick={resetAll} type="button" variant="ghost">
              <RotateCcw aria-hidden="true" /> {labels.reset}
            </Button>
          </div>
          {css && (
            <div className="grid justify-items-start gap-2">
              <Textarea
                aria-label={labels.cssAria}
                className="h-40 w-full rounded-md border border-input bg-background p-2 font-mono text-xs"
                readOnly
                unstyled
                value={css}
              />
              <Button onClick={copyCss} type="button" variant="outline">
                {labels.copyCss}
              </Button>
              <span className="text-sm text-muted-foreground" role="status">
                {copyStatus}
              </span>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
