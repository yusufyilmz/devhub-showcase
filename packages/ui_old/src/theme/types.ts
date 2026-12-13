import type { AppearanceValue } from "@shared/config/theme";

import type {
  ANIMATION_STYLES,
  BLUR_STYLES,
  BORDER_STYLES,
  BRANDS,
  CONTAINER_STYLES,
  FONT_SIZE_STYLES,
  FONT_STYLES,
  GRADIENT_STYLES,
  LINE_HEIGHT_STYLES,
  OPACITY_STYLES,
  PERSPECTIVE_STYLES,
  RADIUS_STYLES,
  SCALE_OPTIONS,
  SHADOW_STYLES,
  SPACING_STYLES,
  THEME_MODES,
  TRACKING_STYLES,
  TRANSITION_STYLES,
  WEIGHT_STYLES,
} from "./options";

export type ThemeMode = (typeof THEME_MODES)[number];

export type InterfaceTheme = AppearanceValue<"theme">;

export type Brand = (typeof BRANDS)[number];

export type BorderStyle = (typeof BORDER_STYLES)[number];

export type ShadowStyle = (typeof SHADOW_STYLES)[number];

export type SpacingStyle = (typeof SPACING_STYLES)[number] | "cozy" | "wide" | "extra";

export type RadiusStyle = (typeof RADIUS_STYLES)[number];

export type TransitionStyle = (typeof TRANSITION_STYLES)[number];

export type ScaleStyle = (typeof SCALE_OPTIONS)[number];

export type PerspectiveStyle = (typeof PERSPECTIVE_STYLES)[number];

export type AnimationStyle = (typeof ANIMATION_STYLES)[number];

export type OpacityStyle = (typeof OPACITY_STYLES)[number];

export type BlurStyle = (typeof BLUR_STYLES)[number];

export type GradientStyle = (typeof GRADIENT_STYLES)[number];

export type FontStyle = (typeof FONT_STYLES)[number];

export type WeightStyle = (typeof WEIGHT_STYLES)[number];

export type TrackingStyle = (typeof TRACKING_STYLES)[number];

export type ContainerStyle = (typeof CONTAINER_STYLES)[number];

export type FontSizeStyle = (typeof FONT_SIZE_STYLES)[number];

export type LineHeightStyle = (typeof LINE_HEIGHT_STYLES)[number];

export interface ThemeConfig {
  animation: AnimationStyle;
  blur: BlurStyle;
  borders: BorderStyle;
  brand: Brand;
  container: ContainerStyle;
  font: FontStyle;
  fontSize: FontSizeStyle;
  gradient: GradientStyle;
  lineHeight: LineHeightStyle;
  opacity: OpacityStyle;
  perspective: PerspectiveStyle;
  radius: RadiusStyle;
  scale: ScaleStyle;
  shadow: ShadowStyle;
  spacing: SpacingStyle;
  theme: ThemeMode;
  tracking: TrackingStyle;
  transition: TransitionStyle;
  weight: WeightStyle;
}

export type ResolvedTheme = "light" | "dark";

export type ThemeToggleOptions = {
  labels?: { light: string; dark: string };
};

export type ThemeProviderOptions = {
  accent: "cyan" | "violet" | "emerald";
  children: React.ReactNode;
  defaultIconColor?: AppearanceValue<"icon-color">;
  defaultTheme?: InterfaceTheme | null;
  defaultMode: ThemeMode;
  portfolioTheme?: string;
};

export interface ThemeActions {
  reset: () => void;
  setAnimation: (animation: AnimationStyle) => void;
  setBlur: (blur: BlurStyle) => void;
  setBorder: (border: BorderStyle) => void;
  setBrand: (brand: Brand) => void;
  setContainer: (container: ContainerStyle) => void;
  setFont: (font: FontStyle) => void;
  setFontSize: (fontSize: FontSizeStyle) => void;
  setGradient: (gradient: GradientStyle) => void;
  setLineHeight: (lineHeight: LineHeightStyle) => void;
  setOpacity: (opacity: OpacityStyle) => void;
  setPerspective: (perspective: PerspectiveStyle) => void;
  setRadius: (radius: RadiusStyle) => void;
  setScale: (scale: ScaleStyle) => void;
  setSettings: (settings: Partial<ThemeConfig>) => void;
  setShadow: (shadow: ShadowStyle) => void;
  setSpacing: (spacing: SpacingStyle) => void;
  setTheme: (theme: ThemeMode) => void;
  setTracking: (tracking: TrackingStyle) => void;
  setTransition: (transition: TransitionStyle) => void;
  setWeight: (weight: WeightStyle) => void;
}

export type ThemeStore = ThemeConfig & ThemeActions;

export interface UiThemeSyncOptions {
  target?: HTMLElement | null;
}
