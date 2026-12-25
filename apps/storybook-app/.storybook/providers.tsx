import type { Decorator } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { ThemeContext } from "@mystudio/ui/theme/context";
import { ToastProvider, ToastViewport } from "@mystudio/ui/toast";

export const decorators: Decorator[] = [
  (Story) => {
    const [globals, updateGlobals] = useGlobals();
    const mode = globals.mode === "dark" ? "dark" : "light";
    return (
      <ToastProvider>
        <ThemeContext.Provider
          value={{
            mode,
            toggle: () => updateGlobals({ mode: mode === "dark" ? "light" : "dark" }),
          }}
        >
          <Story />
          <ToastViewport />
        </ThemeContext.Provider>
      </ToastProvider>
    );
  },
];
