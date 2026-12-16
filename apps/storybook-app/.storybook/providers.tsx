import type { Decorator } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { NotificationProvider } from "@shared/runtime/notifications";
import { ThemeContext } from "@shared/ui/theme/context";
import { NotificationViewport } from "@shared/ui/toast";

export const decorators: Decorator[] = [
  (Story) => {
    const [globals, updateGlobals] = useGlobals();
    const mode = globals.mode === "dark" ? "dark" : "light";
    return (
      <NotificationProvider>
        <ThemeContext.Provider
          value={{
            mode,
            toggle: () => updateGlobals({ mode: mode === "dark" ? "light" : "dark" }),
          }}
        >
          <Story />
          <NotificationViewport />
        </ThemeContext.Provider>
      </NotificationProvider>
    );
  },
];
