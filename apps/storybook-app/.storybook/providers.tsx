import type { Decorator } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { ThemeContext } from "@mystudio/ui/theme/context";
import { ToastProvider, ToastViewport, useNotification } from "@mystudio/ui/toast";

function Notifications() {
  const { notification, close } = useNotification();
  return <ToastViewport notification={notification} onDismiss={close} />;
}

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
          <Notifications />
        </ThemeContext.Provider>
      </ToastProvider>
    );
  },
];
