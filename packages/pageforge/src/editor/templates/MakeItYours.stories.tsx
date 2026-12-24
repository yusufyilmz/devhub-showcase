import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { MakeItYours } from "./MakeItYours";
import type { StarterApplyIssue } from "./StarterApplyForm";
import { currentStarter } from "./starter-story-helpers";

function issueAction(issue: StarterApplyIssue) {
  return fn(async (_previous: StarterApplyIssue | null, _form: FormData) => issue);
}

const meta = {
  args: {
    action: issueAction("save"),
    backHref: "/studio/sites/new?editor=simple",
    requestId: "10000000-0000-4000-8000-000000000008",
    starter: currentStarter("restaurant-menu"),
  },
  component: MakeItYours,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof MakeItYours>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Mono" }));
    await expect(canvas.getByRole("radio", { name: "Mono" }).getAttribute("aria-checked")).toBe(
      "true",
    );
    await expect((canvas.getByRole("switch", { name: "Home" }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    const preview = canvas.getByRole("region", { name: "Draft preview" });
    const name = canvas.getByRole("textbox", { name: "Site name" });
    await userEvent.clear(name);
    await userEvent.type(name, "Fictional Table");
    await expect(preview.querySelector("[data-starter-preview] header")).toHaveTextContent(
      "Fictional Table",
    );
  },
};

export const PhonePreview: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Phone" }));
    await expect(canvas.getByRole("button", { name: "Phone" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    const frame = canvas
      .getByRole("region", { name: "Draft preview" })
      .querySelector("[data-starter-preview]");
    await expect(frame?.getBoundingClientRect().width).toBeLessThanOrEqual(390);
  },
};

export const DuplicateHandle: Story = {
  args: { action: issueAction("duplicate") },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create private draft" }));
    await canvas.findByRole("alert");
  },
};
