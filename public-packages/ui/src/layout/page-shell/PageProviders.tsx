"use client";

// Imported from their own files, so a page does not also load the companion or appearance panels.
import {
  CompanionLayoutContext,
  type CompanionLayoutStorage,
} from "../../chat/agent-companion/layout-storage";
import { ToastProvider } from "../../feedback/toast/ToastProvider";
import { ToastViewport } from "../../feedback/toast/ToastViewport";
import { useNotification } from "../../feedback/toast/toast-context";
import { AppearanceConfigProvider } from "../../theme/appearance/AppearanceConfigProvider";
import type { AppearanceLabels } from "../../theme/appearance/appearance-config-context";
import { ThemeProvider, type ThemeProviderProps } from "../../theme/provider/ThemeProvider";

export type PageProvidersProps = ThemeProviderProps & {
  /** Translated words for the appearance controls. English when omitted. */
  appearanceLabels?: AppearanceLabels;
  /** Where the companion keeps its position and size. They are not kept when omitted. */
  companionLayout?: CompanionLayoutStorage;
};

/**
 * What every page needs around its content: the theme, the appearance words, the companion's
 * saved place and notifications. Wrap it in the app's own providers, such as its locale.
 */
export function PageProviders({
  appearanceLabels,
  children,
  companionLayout,
  ...theme
}: PageProvidersProps) {
  return (
    <ThemeProvider {...theme}>
      <CompanionLayoutContext.Provider value={companionLayout ?? null}>
        <AppearanceConfigProvider labels={appearanceLabels}>
          <ToastProvider>
            {children}
            <Notifications />
          </ToastProvider>
        </AppearanceConfigProvider>
      </CompanionLayoutContext.Provider>
    </ThemeProvider>
  );
}

function Notifications() {
  const { close, notification } = useNotification();
  return <ToastViewport notification={notification} onDismiss={close} />;
}
