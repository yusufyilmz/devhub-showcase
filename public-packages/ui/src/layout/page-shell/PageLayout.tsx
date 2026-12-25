import type { CSSProperties, ReactNode } from "react";

// Imported from their own files, so a page only loads the effects it draws.
import { PaperBurst, type PaperBurstProps } from "../../effects/celebration/PaperBurst";
import { Navigator } from "../../effects/navigator/Navigator";
import type { NavigatorProps } from "../../effects/navigator/types";
import { MouseCircle } from "../../effects/pointer/MouseCircle";
import { ScrollButton, type ScrollButtonProps } from "../../effects/scroll/ScrollButton";
import { ScrollProgress } from "../../effects/scroll/ScrollProgress";
import { ScrollToTop, type ScrollToTopProps } from "../../effects/scroll/ScrollToTop";
import type { SurfaceEffectProps } from "../../effects/surface/types";
import { ToastViewport } from "../../feedback/toast";
import { SkipLink } from "../../navigation/skip-link/SkipLink";
import { cn } from "../../styles/cn";
import { themeScopeAttributes } from "../../theme/providers/theme-scope/attributes";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope/ThemeScopeProvider";
import type {
  ThemeScopeAppearance,
  ThemeScopeBrand,
  ThemeScopeProps,
} from "../../theme/providers/theme-scope/types";
import { cleanThemePreferences, interfaceThemePresets } from "../../theme/variables";
import type { BackgroundProps } from "../background/types";
import { PageBackground } from "./PageBackground";

export type PageLayoutProps = {
  /** The page's content. It goes in the one `main`. */
  children: ReactNode;
  /** Language of the page's words, set on `html`. */
  lang?: string;
  /** Defaults to light for a document. An embedded page without it follows the host. */
  mode?: "light" | "dark";
  /** The interface theme. It brings its own font, corners, spacing and the rest. */
  theme?: ThemeScopeProps["theme"];
  /** A brand palette over the theme. */
  brand?: ThemeScopeBrand;
  /** Single choices, such as `font` or `radius`, over what the theme brings. */
  appearance?: ThemeScopeAppearance;
  /** The app's own selectors, such as `data-accent`. Undefined values are left out. */
  attributes?: Record<`data-${string}`, string | undefined>;
  /** Classes for `html`, such as font variables. */
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties & Record<`--${string}`, string>;
  /**
   * Trusted script that runs before first paint, typically to restore a saved theme.
   * Escape any data you put inside it.
   */
  bootScript?: string;
  structuredData?: unknown;
  /** Render a scoped `div` for Storybook and other hosts that already own `html` and `body`. */
  embed?: boolean;
  /** The site's header, above `main`. */
  header?: ReactNode;
  /** The site's footer, below `main`. */
  footer?: ReactNode;
  /** A floating helper, such as an assistant launcher. It sits outside `main`. */
  companion?: ReactNode;
  /** Any `Background` settings, drawn fixed behind the page. */
  background?: BackgroundProps;
  /** Material, lighting and border effects of the page's backdrop. */
  surface?: SurfaceEffectProps;
  scroll?: {
    /** A bar at the top that fills as the visitor reads. */
    progress?: boolean;
    /** A floating button back to the top. */
    toTop?: boolean | ScrollToTopProps;
    /** A floating button to the next of these sections. */
    next?: Extract<ScrollButtonProps, { sectionIds: readonly string[] }>;
  };
  pointer?: {
    /** A circle that follows the mouse. */
    circle?: boolean;
  };
  /** A rail of the page's sections. Only a client component can pass its functions. */
  navigator?: boolean | NavigatorProps;
  /** Confetti from the middle of the window each time `burst` changes. */
  celebration?: PaperBurstProps;
  /** Words of the skip link. */
  skipLabel?: string;
};

type PageExtrasProps = Pick<PageLayoutProps, "celebration" | "pointer" | "scroll"> & {
  rail: PageLayoutProps["navigator"];
};

/** The floating effects beside the page's content. */
function PageExtras({ celebration, pointer, rail, scroll }: PageExtrasProps) {
  return (
    <>
      {scroll?.toTop ? <ScrollToTop {...(scroll.toTop === true ? {} : scroll.toTop)} /> : null}
      {scroll?.next ? <ScrollButton {...scroll.next} /> : null}
      {pointer?.circle ? <MouseCircle /> : null}
      {rail ? <Navigator {...(rail === true ? {} : rail)} /> : null}
      {celebration ? (
        <div className="pointer-events-none fixed inset-0 z-50">
          <PaperBurst {...celebration} />
        </div>
      ) : null}
    </>
  );
}

/**
 * The frame of every page, used once in an app's root layout: the document, the skip link, the
 * header, the page's one `main`, the footer, page effects and notifications. Pages render their
 * content alone. It must sit inside `PageProviders`, or at least a `ToastProvider`.
 */
export function PageLayout({
  appearance,
  attributes,
  background,
  bodyClassName = "bg-background text-foreground",
  bootScript,
  brand,
  celebration,
  children,
  className,
  companion,
  embed = false,
  footer,
  header,
  lang = "en",
  mode,
  navigator: rail,
  pointer,
  scroll,
  skipLabel,
  structuredData,
  style,
  surface,
  theme,
}: PageLayoutProps) {
  const page = (
    <>
      {background || surface ? <PageBackground {...background} {...surface} /> : null}
      {/* Steps aside when the page brings its own link, unless it only previews such a page. */}
      <SkipLink
        className="[&:has(~div_main_[data-slot=skip-link]):not(:has(~div_main_[data-keep-skip-link]))]:hidden"
        href="#page-content"
      >
        {skipLabel}
      </SkipLink>
      {scroll?.progress ? <ScrollProgress /> : null}
      <div className="flex min-h-svh flex-col">
        {header}
        {/* A full screen of content keeps the footer below the first view. */}
        <main
          className={cn("w-full flex-1", footer && "min-h-svh")}
          id="page-content"
          tabIndex={-1}
        >
          {children}
        </main>
        {footer}
      </div>
      {companion}
      <PageExtras {...{ celebration, pointer, rail, scroll }} />
      <ToastViewport />
    </>
  );

  if (embed) {
    return (
      <ThemeScopeProvider
        {...attributes}
        appearance={appearance}
        brand={brand}
        className={cn(className, bodyClassName, (background || surface) && "relative isolate")}
        lang={lang}
        mode={mode}
        style={style}
        theme={theme}
      >
        {page}
      </ThemeScopeProvider>
    );
  }

  const { style: themeStyle, ...themed } = themeScopeAttributes({
    appearance: {
      ...(theme ? interfaceThemePresets[theme] : undefined),
      ...cleanThemePreferences(appearance),
    },
    brand,
    mode: mode ?? "light",
    theme,
  });

  return (
    <html
      {...attributes}
      {...themed}
      className={cn(className, mode === "dark" && "dark") || undefined}
      lang={lang}
      style={{ ...themeStyle, ...style }}
      suppressHydrationWarning
    >
      <body className={bodyClassName}>
        {bootScript ? <script>{bootScript}</script> : null}
        {structuredData ? (
          <script type="application/ld+json">
            {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
          </script>
        ) : null}
        {page}
      </body>
    </html>
  );
}
