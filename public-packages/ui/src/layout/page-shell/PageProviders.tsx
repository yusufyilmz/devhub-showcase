"use client";

import type { ComponentProps } from "react";

import { LucideProvider } from "lucide-react";

// Imported from their own files, so a page does not also load the companion or appearance panels.
import {
  CompanionLayoutContext,
  type CompanionLayoutStorage,
} from "../../chat/agent-companion/layout-storage";
import { ToastProvider } from "../../feedback/toast/ToastProvider";
import { AppearanceConfigProvider } from "../../theme/providers/labels/AppearanceConfigProvider";
import type { AppearanceLabels } from "../../theme/providers/labels/appearance-config-context";
import {
  ThemeProvider,
  type ThemeProviderProps,
} from "../../theme/providers/theme-provider/ThemeProvider";

export type PageProvidersProps = ThemeProviderProps & {
  /** Translated words for the appearance controls. English when omitted. */
  appearanceLabels?: AppearanceLabels;
  /** Where the companion keeps its position and size. They are not kept when omitted. */
  companionLayout?: CompanionLayoutStorage;
  /** Default size and stroke of every icon. An icon's own props still win. */
  icons?: Omit<ComponentProps<typeof LucideProvider>, "children">;
};

/**
 * What every page needs around its content: the theme, icon defaults, the appearance words, the
 * companion's saved place and notifications, which `PageLayout` shows. Wrap it in the app's own providers,
 * such as its locale.
 */
export function PageProviders({
  appearanceLabels,
  children,
  companionLayout,
  icons,
  ...theme
}: PageProvidersProps) {
  const providers = (
    <ThemeProvider {...theme}>
      <CompanionLayoutContext.Provider value={companionLayout ?? null}>
        <AppearanceConfigProvider labels={appearanceLabels}>
          <ToastProvider>{children}</ToastProvider>
        </AppearanceConfigProvider>
      </CompanionLayoutContext.Provider>
    </ThemeProvider>
  );
  // Without `icons`, a provider the host already has keeps its defaults.
  return icons ? <LucideProvider {...icons}>{providers}</LucideProvider> : providers;
}
