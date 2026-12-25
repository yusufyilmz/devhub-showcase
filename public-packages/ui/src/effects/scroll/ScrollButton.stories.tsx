import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { DemoSections, demoSectionIds, ScrollDemo } from "../../__mocks__/Scroll.fixtures";
import { VariantGallery } from "../../__mocks__/VariantGallery";
import { ScrollButton } from "./ScrollButton";

const meta = {
  args: { direction: "down", onClick: fn() },
  component: ScrollButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Effects/Scroll/Scroll Button",
} satisfies Meta<typeof ScrollButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The floating button bounces and takes you one section down, until the last one. */
export const Floating: Story = {
  parameters: { layout: "padded" },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("scroll-demo");
    await userEvent.click(canvas.getByRole("button", { name: "Scroll to next section" }));
    await waitFor(() => expect(box.scrollTop).toBeGreaterThan(300), { timeout: 3000 });
  },
  render: () => (
    <ScrollDemo>
      <DemoSections />
      <ScrollButton sectionIds={demoSectionIds} />
    </ScrollDemo>
  ),
};

/** A plain control for a host that does the scrolling itself. */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Scroll to next section" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Up: Story = { args: { direction: "up" } };

const sections = ["Overview", "Projects", "Contact"];
const sectionIds = sections.map((title) => `scroll-example-${title.toLowerCase()}`);

/** Scroll manually or use the fixed action. It disappears on Contact and returns on scrolling back. */
export const SectionNavigation: Story = {
  parameters: { docs: { story: { height: "420px", inline: false } }, layout: "fullscreen" },
  render: () => (
    <main>
      {sections.map((title, index) => (
        <section
          className="grid min-h-screen place-items-center border-b border-border bg-background text-foreground even:bg-muted"
          id={sectionIds[index]}
          key={title}
        >
          <h2 className="text-2xl font-semibold">{title}</h2>
        </section>
      ))}
      <ScrollButton sectionIds={sectionIds} />
    </main>
  ),
};

const scrollDown = () => window.scrollBy({ top: window.innerHeight });
const scrollUp = () => window.scrollTo({ top: 0 });

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Down", <ScrollButton direction="down" key="Down" onClick={scrollDown} />],
        ["Up", <ScrollButton direction="up" key="Up" onClick={scrollUp} />],
      ]}
    />
  ),
};
