import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ContactFormSection } from "./ContactFormSection";

const meta = {
  args: sectionStory("contact-form"),
  component: ContactFormSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-contact-form-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Contact Form/Contact Form Section",
} satisfies Meta<typeof ContactFormSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Tell me about your project" })).toBeVisible();
    await expect(canvas.getByRole("textbox", { name: "Your email" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Open email app" })).toBeDisabled();
  },
};
export const Compact: Story = { args: sectionStory("contact-form", "compact") };

export const DetailsAndForm: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "contact-split" },
    },
  },
};

export const EmailDraftFields: Story = {
  args: { preview: false },
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole("textbox", { name: "Your email" });
    const subject = canvas.getByRole("textbox", { name: "Subject" });
    const message = canvas.getByRole("textbox", { name: "Message" });

    await userEvent.type(email, "reader@example.com");
    await userEvent.type(subject, "Project inquiry");
    await userEvent.type(message, "Could we schedule a short call?");
    await expect(email).toBeValid();
    await expect(subject).toBeValid();
    await expect(message).toBeValid();
    await expect(canvas.getByRole("button", { name: "Open email app" })).toBeEnabled();
  },
};
