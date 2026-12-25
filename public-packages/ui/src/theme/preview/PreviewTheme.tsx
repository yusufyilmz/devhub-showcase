"use client";

import "./preview-theme.css";

import {
  type ComponentPropsWithoutRef,
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import { cn } from "../../styles/cn";
import type { PortfolioAccentId, PortfolioTheme } from "../variables/portfolio-themes";

type PreviewTheme = {
  accent: PortfolioAccentId;
  setAccent: (accent: PortfolioAccentId) => void;
  setTheme: (theme: PortfolioTheme) => void;
  theme: PortfolioTheme;
};

const PreviewThemeContext = createContext<PreviewTheme | null>(null);

/** Shares one demo theme and accent between previews. Nothing is saved. */
export function ThemePreviewProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<PortfolioTheme>("studio");
  const [accent, setAccent] = useState<PortfolioAccentId>("cyan");
  const value = useMemo(() => ({ accent, setAccent, setTheme, theme }), [accent, theme]);
  return <PreviewThemeContext.Provider value={value}>{children}</PreviewThemeContext.Provider>;
}

/** Keeps the surrounding provider when there is one, so previews around it stay in step. */
export function PreviewThemeBoundary({ children }: { children: ReactNode }) {
  return useContext(PreviewThemeContext) ? (
    children
  ) : (
    <ThemePreviewProvider>{children}</ThemePreviewProvider>
  );
}

/** The shared demo theme, or a local one when no provider is present. */
export function useThemePreview(): PreviewTheme {
  const shared = useContext(PreviewThemeContext);
  const [theme, setTheme] = useState<PortfolioTheme>("studio");
  const [accent, setAccent] = useState<PortfolioAccentId>("cyan");
  return shared ?? { accent, setAccent, setTheme, theme };
}

export type ThemePreviewFrameProps = ComponentPropsWithoutRef<"div"> & {
  accent: PortfolioAccentId;
  theme: PortfolioTheme;
  /** Border only, without the floating shadow. */
  flat?: boolean;
};

/**
 * A surface painted with a portfolio theme and accent. Light and dark follow the page
 * appearance, so the preview always matches the visitor's chosen mode. Theme colors come from
 * `@mystudio/ui/foundation.css`.
 */
export function ThemePreviewFrame({
  accent,
  children,
  className,
  flat = false,
  theme,
  ...props
}: ThemePreviewFrameProps) {
  return (
    <div
      {...props}
      className={cn("themed-frame", flat && "themed-frame-flat", className)}
      data-portfolio-theme={theme}
      data-preview-accent={accent}
    >
      {children}
    </div>
  );
}

/** Applies the shared demo theme to its children. */
export function SharedThemePreviewFrame(props: Omit<ThemePreviewFrameProps, "accent" | "theme">) {
  const { accent, theme } = useThemePreview();
  return <ThemePreviewFrame {...props} accent={accent} theme={theme} />;
}
