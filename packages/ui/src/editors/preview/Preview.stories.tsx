import type { Meta, StoryObj } from "@storybook/react-vite";

import { PreviewFrame, PreviewThumbnail } from "./Preview";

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
  title: "UI/Editors/PreviewThumbnail",
} satisfies Meta<typeof PreviewThumbnail>;
export default thumbMeta;
type ThumbStory = StoryObj<typeof thumbMeta>;

export const Template: ThumbStory = {};
export const Page: ThumbStory = { args: { headline: "About", kicker: "PAGE", kind: "page" } };
export const App: ThumbStory = { args: { headline: "Fitness", kicker: "APP", kind: "app" } };

const frameMeta = {
  args: { device: "desktop", mode: "draft" },
  component: PreviewFrame,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Editors/PreviewFrame",
} satisfies Meta<typeof PreviewFrame>;
export const Desktop: StoryObj<typeof frameMeta> = { ...frameMeta };
export const Live: StoryObj<typeof frameMeta> = { ...frameMeta, args: { mode: "live" } };
export const Phone: StoryObj<typeof frameMeta> = { ...frameMeta, args: { device: "phone" } };
