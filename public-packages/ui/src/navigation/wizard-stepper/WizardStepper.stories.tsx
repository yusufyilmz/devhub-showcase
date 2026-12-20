import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { WizardStepper } from "./WizardStepper";

const steps = [{ title: "Details" }, { title: "Appearance" }, { title: "Review" }];
const meta = {
  args: { current: 1, steps },
  component: WizardStepper,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=868-18010",
    },
  },
  tags: ["autodocs"],
  title: "UI/Navigation/Wizard Stepper",
} satisfies Meta<typeof WizardStepper>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const MobileError: Story = {
  args: {
    current: 2,
    error: true,
    errorMessage: "Choose an appearance to continue.",
    viewport: "mobile",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation")).toHaveClass("shadow-xs");
    await expect(canvas.getByText("Appearance").closest("li")).toHaveAttribute(
      "aria-current",
      "step",
    );
    await expect(canvas.getByRole("alert")).toHaveTextContent("Choose an appearance to continue.");
  },
};
export const Review: Story = { args: { current: 3 } };
export const LinkedSteps: Story = {
  args: {
    current: 2,
    steps: [{ href: "#designs", title: "Choose a design" }, { title: "Customize" }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Choose a design" })).toHaveAttribute(
      "href",
      "#designs",
    );
    await expect(canvas.getByText("Customize").closest("li")).toHaveAttribute(
      "aria-current",
      "step",
    );
  },
};
export const AllVariants: Story = {
  render: (args) => (
    <div className="grid gap-lg md:grid-cols-2">
      {(["desktop", "mobile"] as const).map((viewport) => (
        <div
          className={viewport === "mobile" ? "grid max-w-[343px] gap-s" : "grid gap-s"}
          key={viewport}
        >
          {[1, 2, 3].map((current) => (
            <div className="grid gap-s" key={current}>
              <WizardStepper
                {...args}
                current={current}
                label={`${viewport} step ${current}`}
                viewport={viewport}
              />
              <WizardStepper
                {...args}
                current={current}
                error
                errorMessage={`Complete step ${current} to continue.`}
                label={`${viewport} step ${current} with error`}
                viewport={viewport}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
