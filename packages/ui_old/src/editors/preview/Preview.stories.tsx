import type { Meta, StoryObj } from "@storybook/react-vite";

import { PreviewThumbnail } from "./Preview";

const thumbMeta = {
  args: { headline: "Build your world", kind: "template" },
  component: PreviewThumbnail,
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Editors/PreviewThumbnail",
} satisfies Meta<typeof PreviewThumbnail>;
export default thumbMeta;
type ThumbStory = StoryObj<typeof thumbMeta>;

export const Template: ThumbStory = {};
export const Page: ThumbStory = { args: { headline: "About", kicker: "PAGE", kind: "page" } };
export const App: ThumbStory = { args: { headline: "Fitness", kicker: "APP", kind: "app" } };
