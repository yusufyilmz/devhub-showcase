import "@shared/ui/foundation.css";

import type { Preview } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { BRANDS, SPACING_STYLES, ThemeContext } from "@shared/ui/theme";

import { SectionStoryCanvas } from "./section-story-canvas";
import { ThemePreview } from "./theme-preview";

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const [globals, updateGlobals] = useGlobals();
      const mode = globals.mode === "dark" ? "dark" : "light";
      const sectionStory =
        context.componentId !== "section-library" &&
        (context.title.startsWith("Section Library/") || context.title.startsWith("UI/Sections/"));
      const pageCanvas = context.parameters.pageCanvas === true;
      const fullBleed =
        context.parameters.sectionCanvas === "full-bleed" ||
        (pageCanvas && context.parameters.sectionCanvas !== "padded");
      return (
        <ThemePreview fullBleed={sectionStory || pageCanvas} globals={globals}>
          <ThemeContext.Provider
            value={{
              mode,
              toggle: () => updateGlobals({ mode: mode === "dark" ? "light" : "dark" }),
            }}
          >
            {sectionStory ? (
              <SectionStoryCanvas fullBleed={fullBleed}>
                <Story />
              </SectionStoryCanvas>
            ) : (
              <Story />
            )}
          </ThemeContext.Provider>
        </ThemePreview>
      );
    },
  ],
  globalTypes: {
    brand: {
      description: "Semantic color palette",
      toolbar: { dynamicTitle: true, icon: "paintbrush", items: [...BRANDS] },
    },
    mode: {
      description: "Color mode",
      toolbar: { dynamicTitle: true, icon: "circlehollow", items: ["light", "dark"] },
    },
    radius: {
      toolbar: {
        dynamicTitle: true,
        icon: "outline",
        items: ["square", "small", "base", "rounded", "pill"],
      },
    },
    spacing: {
      toolbar: {
        dynamicTitle: true,
        icon: "grow",
        items: [...SPACING_STYLES],
      },
    },
  },
  initialGlobals: { brand: "white", mode: "light", radius: "base", spacing: "comfortable" },
  parameters: {
    a11y: { test: "todo" },
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
};

export default preview;
