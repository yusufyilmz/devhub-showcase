import type { Decorator } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { NotificationProvider } from "@shared/ui_old/providers";
import { ThemeContext } from "@shared/ui_old/theme";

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
        </ThemeContext.Provider>
      </NotificationProvider>
    );
  },
];
