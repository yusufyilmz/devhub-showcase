import type { Meta, StoryObj } from "@storybook/react-vite";

import { WizardStepper } from "./WizardStepper";

const steps = [{ title: "Choose a start" }, { title: "Make it yours" }, { title: "Publish site" }];

const meta = {
  args: { current: 2, steps },
  component: WizardStepper,
  decorators: [
    (Story) => (
      <div className="w-[660px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Editors/Wizard Stepper",
} satisfies Meta<typeof WizardStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Step2: Story = {};
export const Step1: Story = { args: { current: 1 } };
export const ErrorState: Story = {
  args: { current: 3, error: true, errorMessage: "Publishing failed. Try again." },
};
