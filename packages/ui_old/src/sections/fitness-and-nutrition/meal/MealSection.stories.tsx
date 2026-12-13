import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { MealSection, type MealSectionProps } from "./MealSection";

function MealPreview(props: MealSectionProps) {
  const [logged, setLogged] = useState(props.logged);
  const [items, setItems] = useState(props.items);
  return (
    <MealSection
      {...props}
      items={items}
      logged={logged}
      onItemChange={(id, checked) => {
        props.onItemChange(id, checked);
        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, checked } : item)),
        );
      }}
      onLoggedChange={(next) => {
        props.onLoggedChange(next);
        setLogged(next);
      }}
    />
  );
}

const meta = {
  args: {
    backToToday: { label: "Back to Today", onClick: fn() },
    description: "Lunch · 12:30",
    eyebrow: "Private · owner only",
    items: [
      { checked: false, detail: "1 serving", id: "quinoa", title: "Cooked quinoa" },
      { checked: false, detail: "1 serving", id: "greens", title: "Mixed greens" },
      { checked: false, detail: "1 tbsp", id: "dressing", title: "Lemon dressing" },
    ],
    labels: { logged: "Lunch logged · 12:30", markEaten: "Mark eaten", undo: "Undo meal log" },
    logged: false,
    loggedDescription: "Lunch logged · 12:30",
    onItemChange: fn(),
    onLoggedChange: fn(),
    title: "Quinoa bowl",
  },
  component: MealSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-meal",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4352",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  render: (args) => <MealPreview key={String(args.logged)} {...args} />,
  tags: ["autodocs"],
} satisfies Meta<typeof MealSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checklist: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4353",
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const quinoa = canvas.getByRole("checkbox", { name: "Cooked quinoa" });
    await expect(quinoa).toHaveAccessibleDescription("1 serving");
    await userEvent.click(quinoa);
    await expect(args.onItemChange).toHaveBeenCalledWith("quinoa", true);
    await userEvent.click(canvas.getByRole("button", { name: "Mark eaten" }));
    await expect(args.onLoggedChange).toHaveBeenLastCalledWith(true);
    await expect(canvas.getByRole("status")).toHaveTextContent("Lunch logged · 12:30");
    await expect(canvas.queryByRole("checkbox")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Undo meal log" }));
    await expect(args.onLoggedChange).toHaveBeenLastCalledWith(false);
    await expect(canvas.getByRole("checkbox", { name: "Cooked quinoa" })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Back to Today" }));
    await expect(args.backToToday?.onClick).toHaveBeenCalledOnce();
  },
};

export const Logged: Story = {
  args: { logged: true },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1950-1164",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("checkbox")).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Undo meal log" })).toBeVisible();
    await expect(canvas.getByText("1 tbsp")).toBeVisible();
  },
};

export const ChecklistPhone: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4378",
    },
  },
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <MealPreview key={String(args.logged)} {...args} />
    </div>
  ),
};

export const LoggedPhone: Story = {
  args: { logged: true },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1950-1214",
    },
  },
  render: ChecklistPhone.render,
};
