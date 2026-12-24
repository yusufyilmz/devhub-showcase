import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { id } from "../__mocks__/fixtures";
import { ComposedSection } from "./ComposedSection";

const link = {
  destination: { type: "external", url: "https://example.test/visit" },
  id: id(2),
  label: "Book a workshop",
} as const;
const meta = {
  args: {
    assetUrl: () => "",
    hrefForPage: () => undefined,
    section: {
      document: {
        content: [],
        footer: {
          actions: [
            {
              id: id(7),
              items: [{ ...link, id: id(8), label: "Contact the studio" }],
              kind: "quick-links",
            },
          ],
          layout: "stacked",
          links: [
            { ...link, id: id(5), label: "Directions" },
            { ...link, id: id(6), label: "Studio hours" },
          ],
          linksLayout: "grid",
          showDivider: true,
        },
        header: {
          actions: [
            { ...link, kind: "studio-button" },
            {
              id: id(3),
              items: [
                {
                  ...link,
                  disabled: true,
                  id: id(4),
                  kind: "button",
                  label: "Waitlist",
                  style: "outline",
                },
              ],
              kind: "action-group",
            },
          ],
          description: "Drop into the studio for printmaking and bookbinding.",
          layout: "responsive",
          title: "Open day",
        },
        kind: "composition",
        schemaVersion: 2,
      },
      id: id(1),
    },
    width: "contained",
  },
  component: ComposedSection,
  title: "PageForge/Preview/Section Actions",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Workshop: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: link.label })).toHaveAttribute(
      "href",
      link.destination.url,
    );
    await expect(canvas.getByRole("button", { name: "Waitlist" })).toBeDisabled();
    await expect(canvas.getByRole("link", { name: "Contact the studio" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Directions" })).toBeVisible();
  },
};
export const Phone: Story = {
  ...Workshop,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[20rem]">
        <Story />
      </div>
    ),
  ],
};
