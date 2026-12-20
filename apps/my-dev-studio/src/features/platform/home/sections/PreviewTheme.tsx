"use client";

import "./home.css";

import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  getPortfolioThemeVariables,
  getPreviewAccent,
  type PortfolioAccentId,
  type PortfolioTheme,
} from "@internal/types";
import { cn } from "@mydevstudio/ui/cn";

type PreviewTheme = {
  accent: PortfolioAccentId;
  setAccent: (accent: PortfolioAccentId) => void;
  setTheme: (theme: PortfolioTheme) => void;
  theme: PortfolioTheme;
};

const PreviewThemeContext = createContext<PreviewTheme | null>(null);

/** Shares the demo theme and accent between homepage previews. Nothing is saved. */
export function HomePreviewThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<PortfolioTheme>("studio");
  const [accent, setAccent] = useState<PortfolioAccentId>("cyan");
  const value = useMemo(() => ({ accent, setAccent, setTheme, theme }), [accent, theme]);
  return <PreviewThemeContext.Provider value={value}>{children}</PreviewThemeContext.Provider>;
}

/** The shared demo theme, or a local one when no provider is present. */
export function usePreviewTheme(): PreviewTheme {
  const shared = useContext(PreviewThemeContext);
  const [theme, setTheme] = useState<PortfolioTheme>("studio");
  const [accent, setAccent] = useState<PortfolioAccentId>("cyan");
  return shared ?? { accent, setAccent, setTheme, theme };
}

export function previewThemeStyle(theme: PortfolioTheme, accent: PortfolioAccentId) {
  return { ...getPortfolioThemeVariables(theme), ...getPreviewAccent(accent) } as CSSProperties;
}

/**
 * A surface painted with a portfolio theme and accent. Light and dark follow the page
 * appearance, so the preview always matches the visitor's chosen mode.
 */
export function PreviewThemeFrame({
  accent,
  children,
  className,
  style,
  theme,
  ...props
}: ComponentPropsWithoutRef<"div"> & { accent: PortfolioAccentId; theme: PortfolioTheme }) {
  return (
    <div
      {...props}
      className={cn("home-preview-browser", className)}
      data-portfolio-theme={theme}
      data-preview-accent={accent}
      style={{ ...previewThemeStyle(theme, accent), ...style }}
    >
      {children}
    </div>
  );
}

/** Applies the shared demo theme to its children. */
export function SharedPreviewThemeFrame(props: ComponentPropsWithoutRef<"div">) {
  const { accent, theme } = usePreviewTheme();
  return <PreviewThemeFrame {...props} accent={accent} theme={theme} />;
}
