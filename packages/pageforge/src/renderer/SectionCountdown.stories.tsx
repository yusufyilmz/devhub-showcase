import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { timeLayouts } from "../catalog/sections/time-layouts";
import { ComposedSection } from "./ComposedSection";

function sample(kind: string) {
  const section = timeLayouts([]).find((entry) => entry.kind === kind)?.draft;
  if (!section) throw new Error("Missing time layout");
  return section;
}

const meta = {
  args: {
    assetUrl: () => "",
    hrefForPage: () => undefined,
    section: sample("Countdown hero"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-countdown",
  parameters: {
    chromatic: { ignoreSelectors: ['[role="timer"] strong'] },
    layout: "fullscreen",
  },
  title: "PageForge/Preview/Section Countdown",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CountdownHero: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole("timer")).toHaveAttribute("aria-live", "off");
    const control = canvas.getByRole("button", { name: /countdown/i });
    const initial = control.textContent;
    await userEvent.tab();
    await expect(control).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(control.textContent).not.toBe(initial);
    await userEvent.keyboard(" ");
    await expect(control.textContent).toBe(initial);
    await expect(canvas.getByText(/19:00:00.*Europe\/Madrid/)).toBeVisible();
  },
};

const completed = sample("Countdown hero");
const event = completed.document.content[0];
if (event?.kind !== "text" || !event.countdown) throw new Error("Missing countdown");
event.countdown.target = "2020-04-23T17:00:00Z";
export const Completed: Story = {
  args: { section: completed },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("status")).toHaveTextContent(
      "The demonstration has started.",
    );
    await expect(canvas.queryByRole("timer")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const ReducedMotionPhone: Story = {
  args: { language: "tr" },
  globals: { mode: "dark", motion: "reduced" },
  play: async ({ canvas }) => {
    const phone = canvas.getByTestId("phone");
    await phone.ownerDocument.fonts.ready;
    await waitFor(() => expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth));
    await expect(await canvas.findByRole("timer")).toBeVisible();
    await expect(canvas.getByText(/saniye/i)).toBeVisible();
  },
  render: (args) => (
    <div className="@container/placement mx-auto w-full max-w-[375px]" data-testid="phone">
      <ComposedSection {...args} />
    </div>
  ),
};

export const CurrentMilestone: Story = {
  args: { section: sample("Current milestone") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("listitem", { current: "step" })).toHaveTextContent("Prototype");
  },
};
