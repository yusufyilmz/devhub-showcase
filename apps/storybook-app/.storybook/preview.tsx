import "storybook-scope.css";

import type { Preview } from "@storybook/react-vite";

import { withStoryFrame } from "./decorators/with-story-frame";
import { settings } from "./settings";

const preview: Preview = {
  ...settings,
  decorators: [withStoryFrame],
};

export default preview;
