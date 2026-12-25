import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { DemoSections, ScrollDemo } from "../../__mocks__/Scroll.fixtures";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { ScrollToTop } from "./ScrollToTop";

const meta = {
  component: ScrollToTop,
  parameters: { layout: "padded" },
  render: (args) => (
    <ScrollDemo>
      <DemoSections />
      <ScrollToTop {...args} />
    </ScrollDemo>
  ),
  tags: ["autodocs"],
  title: "UI/Effects/Scroll/Scroll To Top",
} satisfies Meta<typeof ScrollToTop>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Scroll down to reveal it, then press it to go back up. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("scroll-demo");
    box.scrollTop = 600;
    const button = await canvas.findByRole("button", { name: "Scroll to top" });
    await userEvent.click(button);
    await waitFor(() => expect(box.scrollTop).toBe(0), { timeout: 3000 });
  },
};

/** Shows its label on the way down and turns into a bouncing arrow at the end. */
export const WithLabel: Story = {
  args: { children: "Back to top", offset: 100 },
  play: async ({ canvas }) => {
    const box = canvas.getByTestId("scroll-demo");
    box.scrollTop = 600;
    const button = await canvas.findByRole("button", { name: "Back to top" });
    await expect(button).toHaveTextContent("Back to top");
    box.scrollTop = box.scrollHeight;
    await waitFor(() => expect(button).toHaveTextContent(""));
    await expect(button.querySelector("svg")).not.toBeNull();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, WithLabel }} wide />,
};
