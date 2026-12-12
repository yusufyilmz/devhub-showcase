import "./preview.css";
import "./story-canvas.css";

import type { Preview } from "@storybook/react-vite";
import { useGlobals } from "storybook/preview-api";

import { BRANDS, SPACING_STYLES, ThemeContext } from "@shared/ui_old/theme";

import { SectionStoryCanvas } from "./section-story-canvas";
import { ThemePreview } from "./theme-preview";

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const [globals, updateGlobals] = useGlobals();
      const mode = globals.mode === "dark" ? "dark" : "light";
      const sectionStory =
        context.componentId !== "section-library" &&
        (context.title.startsWith("Section Library/") ||
          context.title.startsWith("UI Old/Sections/"));
      const pageCanvas = context.parameters.pageCanvas === true;
      const componentCanvas =
        context.title.startsWith("UI/") &&
        !sectionStory &&
        !pageCanvas &&
        context.parameters.layout !== "fullscreen" &&
        context.viewMode === "story";
      const fullBleed =
        context.parameters.sectionCanvas === "full-bleed" ||
        (pageCanvas && context.parameters.sectionCanvas !== "padded");
      return (
        <ThemePreview
          fullBleed={sectionStory || pageCanvas || componentCanvas}
          globals={globals}
          themeDocument={context.viewMode === "story"}
        >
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
            ) : componentCanvas ? (
              <div className="story-canvas" data-story-canvas="">
                <div className="story-canvas-surface">
                  <Story />
                </div>
              </div>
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
    motion: {
      description: "Follow the OS preference or reduce motion in this preview",
      toolbar: { dynamicTitle: true, icon: "play", items: ["system", "reduced"] },
    },
    radius: {
      toolbar: {
        dynamicTitle: true,
        icon: "outline",
        items: ["square", "small", "base", "rounded", "pill"],
      },
    },
    spacing: {
      name: "Density",
      toolbar: {
        dynamicTitle: true,
        icon: "grow",
        items: [...SPACING_STYLES],
      },
    },
  },
  initialGlobals: {
    // Figma masters use the platform palette, so stories and Chromatic baselines start there.
    brand: "platform",
    mode: "light",
    motion: "system",
    radius: "base",
    spacing: "comfortable",
  },
  parameters: {
    a11y: { test: "todo" },
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    viewport: {
      options: {
        desktop: { name: "Desktop", styles: { height: "900px", width: "1440px" } },
        phone: { name: "Phone", styles: { height: "844px", width: "390px" } },
        tablet: { name: "Tablet", styles: { height: "1024px", width: "768px" } },
      },
    },
  },
};

export default preview;
