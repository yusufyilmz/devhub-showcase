import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import type { PageForgeSectionNode } from "@internal/types/page";

import { id } from "../__mocks__/fixtures";
import { createSection, readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";

type Card = NonNullable<Extract<PageForgeSectionNode, { kind: "card" }>["card"]>;
function saved(presentation: Card["presentation"]) {
  const section = createSection(id(1));
  section.document.background = {
    customGradient: {
      from: "accent",
      height: 65,
      opacity: 0.65,
      type: "radial",
      width: 85,
      x: 30,
      y: 20,
    },
    dots: "fine",
    surface: "muted",
  };
  section.document.content = [
    {
      actions: [
        {
          destination: { type: "external", url: "https://example.com/atlas" },
          id: id(3),
          kind: "button",
          label: "View report",
        },
      ],
      body: "Discover the library behind the Atlas research platform.",
      card: { accent: "left", accentSize: 3, appearance: "muted", presentation, type: "outline" },
      description: presentation?.kind === "project" ? "Atlas research team" : "Research tools",
      id: id(2),
      kind: "card",
      media: {
        alt: "Atlas research interface",
        assetId: id(4),
        caption: "Atlas directory view",
        crop: "fit",
      },
      title: "Atlas project",
    },
  ];
  return readSection(serializeSection(section));
}

const meta = {
  args: {
    assetUrl: () => "/examples/atlas-interface.svg",
    hrefForPage: () => undefined,
    section: saved(undefined),
    width: "contained",
  },
  component: ComposedSection,
  id: "preview-surfacecard",
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="@container/placement min-w-0">
      <ComposedSection {...args} />
    </div>
  ),
  title: "PageForge/Preview/Surface Card",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overlay: Story = {
  args: {
    section: saved({
      kind: "content",
      layout: "overlay",
      overlay: "heavy",
      size: "lg",
      tone: "media",
    }),
  },
  globals: { mode: "dark", motion: "reduced" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Atlas directory view")).toBeVisible();
    await expect(
      canvas.getByText("Atlas directory view").closest("[data-slot=card-content-media]"),
    ).toBeNull();
    await expect(canvas.getByRole("link", { name: "View report" })).toHaveAttribute(
      "href",
      "https://example.com/atlas",
    );
  },
};

export const Project: Story = {
  args: { section: saved({ descriptionRole: "team", kind: "project" }) },
  globals: { motion: "reduced", theme: "bloom" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Atlas research interface" })).toBeVisible();
    await expect(canvas.getByText("Atlas research team")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "View report" })).toHaveAttribute(
      "href",
      "https://example.com/atlas",
    );
    await expect(canvas.getByText("Atlas directory view")).toBeVisible();
    await expect(
      canvas.getByText("Atlas directory view").closest("[data-media=single]"),
    ).toBeNull();
    const card = canvas.getByRole("heading", { name: "Atlas project" }).closest("[data-slot=card]");
    await expect(card).toHaveAttribute("data-type", "outline");
    await expect(card).toHaveAttribute("data-appearance", "muted");
  },
};

export const TextDisclosure: Story = {
  args: { section: saved({ kind: "text" }) },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Atlas project" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("link", { name: "View report" })).toBeVisible();
    await userEvent.click(button);
    await expect(canvas.queryByRole("link")).toBeNull();
  },
};

export const Reveal: Story = {
  args: { section: saved({ kind: "reveal", style: "rich" }) },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Show details for Atlas project" });
    button.focus();
    await waitFor(() => expect(button).toHaveAttribute("aria-expanded", "true"));
    await userEvent.keyboard("{Escape}");
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  },
};

export const Tools: Story = {
  args: { section: saved({ kind: "tools" }) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "View report" })).toHaveFocus();
  },
};

export const HoverPreview: Story = {
  args: { section: saved({ kind: "hover", width: "wide" }) },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Atlas project" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    await expect(canvas.getByRole("link", { name: "View report" })).toBeVisible();
  },
};
