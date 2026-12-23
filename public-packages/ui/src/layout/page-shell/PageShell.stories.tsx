import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { PageShell } from "./PageShell";

/** Stories render `embed`, because Storybook already owns `html` and `body`. */
const meta = {
  args: {
    attributes: { "data-theme": "paper" },
    bodyClassName: "bg-background p-xl text-foreground",
    children: (
      <>
        <p className="text-lg font-semibold">Document frame</p>
        <p className="text-sm text-muted-foreground">
          The host supplies its theme values, scripts and providers.
        </p>
      </>
    ),
    embed: true,
    lang: "en",
    mode: "light",
  },
  component: PageShell,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Layout/Page Shell",
} satisfies Meta<typeof PageShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const frame = canvas.getByText("Document frame").parentElement;
    await expect(frame).toHaveAttribute("data-mode", "light");
    await expect(frame).toHaveAttribute("data-theme", "paper");
    await expect(frame).toHaveAttribute("lang", "en");
  },
};

export const PaperDark: Story = { args: { mode: "dark" } };

export const WithBackground: Story = {
  args: {
    background: { effect: "orbs" },
    mode: "dark",
  },
  // The background is `fixed`; a transform keeps it inside the preview.
  decorators: [
    (Story) => (
      <div className="translate-z-0">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("[data-page-background]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  },
};

export const Variants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Light", <PageShell key="Light" {...args} />],
        ["Dark", <PageShell key="Dark" {...args} mode="dark" />],
        [
          "Platform",
          <PageShell
            key="Platform"
            {...args}
            attributes={{ "data-accent": "cyan", "data-theme": "platform" }}
          />,
        ],
      ]}
    />
  ),
};
