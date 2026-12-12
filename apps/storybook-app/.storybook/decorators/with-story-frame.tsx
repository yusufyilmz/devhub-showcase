import type { Decorator } from "@storybook/react-vite";

import { StoryCanvas } from "./story-canvas";
import { ThemePreview } from "./theme-preview";

export const withStoryFrame: Decorator = (Story, context) => {
  const { componentId, globals, parameters, title, viewMode } = context;
  const section =
    componentId !== "section-library" &&
    (title.startsWith("UI/Sections/") ||
      title.startsWith("Section Library/") ||
      title.startsWith("UI Old/Sections/") ||
      parameters.sectionCanvas !== undefined);
  const page = parameters.pageCanvas === true || parameters.layout === "fullscreen";
  const canvas = title.startsWith("UI/") && !section && !page && viewMode === "story";
  const fullBleed =
    parameters.sectionCanvas === "full-bleed" || (page && parameters.sectionCanvas !== "padded");

  return (
    <ThemePreview
      fullBleed={section || page || canvas}
      globals={globals}
      themeDocument={viewMode === "story"}
    >
      {section || canvas ? (
        <StoryCanvas fullBleed={fullBleed} section={section}>
          <Story />
        </StoryCanvas>
      ) : (
        <Story />
      )}
    </ThemePreview>
  );
};
