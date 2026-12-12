import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { ContentTabs } from "./ContentTabs";

const items = [
  {
    content:
      "Understand the people you are designing for, test the important assumptions and agree what to build next.",
    description: "Make a confident start.",
    heading: "Design research",
    id: "research",
    title: "Research",
  },
  {
    content:
      "Explore clear flows and useful interfaces, then refine the details your team needs to implement them.",
    description: "Turn a direction into an experience.",
    heading: "Product design",
    id: "product",
    title: "Product",
  },
  {
    content:
      "Build reusable components, document meaningful patterns and make the next product decision easier.",
    description: "Keep the experience coherent.",
    heading: "Design systems",
    id: "systems",
    title: "Systems",
  },
];

const meta = {
  args: {
    defaultSelectedId: "research",
    items,
    label: "Work areas",
  },
  component: ContentTabs,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentTabs {...args} />
    </div>
  ),
  title: "UI/Navigation/Tabs/Content Tabs",
} satisfies Meta<typeof ContentTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SecondSelected: Story = {
  args: { defaultSelectedId: "product" },
};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[327px]">
      <ContentTabs {...args} />
    </div>
  ),
};

export const SystemsSelected: Story = {
  args: { defaultSelectedId: "systems" },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="grid gap-lg">
      {["max-w-[1080px]", "max-w-[327px]"].map((width) =>
        items.map(({ id }) => (
          <ContentTabs
            {...args}
            className={width}
            defaultSelectedId={id}
            key={width + id}
            label={`Work areas, ${width.includes("327") ? "narrow" : "wide"}, ${id}`}
          />
        )),
      )}
    </div>
  ),
};

export const DisabledMiddle: Story = {
  args: { items: items.map((item) => ({ ...item, disabled: item.id === "product" })) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Research" }));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(canvas.getByRole("tabpanel", { name: "Systems" })).toBeVisible());
  },
};
