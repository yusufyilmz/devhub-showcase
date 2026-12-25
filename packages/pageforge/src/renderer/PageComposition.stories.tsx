import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { movePageForgeLayout, type PageForgePageContent } from "@internal/types";

import { PageForgeLayoutPicker } from "../editor/page-builder/original/LayoutPicker";
import { PageForgePageComposition, type PageForgePageCompositionProps } from "./PageComposition";

const home = "10000000-0000-4000-8000-000000000001";
const about = "10000000-0000-4000-8000-000000000002";
const hero = "20000000-0000-4000-8000-000000000001";
const text = "20000000-0000-4000-8000-000000000002";
const cta = "20000000-0000-4000-8000-000000000003";
const empty = "20000000-0000-4000-8000-000000000004";

const content: PageForgePageContent = {
  document: {
    layout: "split-scroll",
    placements: [
      {
        id: hero,
        presentation: { surface: "muted", variant: "centered", width: "bleed" },
        region: "hero",
        sectionId: hero,
        visible: true,
      },
      {
        id: text,
        presentation: { surface: "plain", variant: "prose", width: "reading" },
        region: "main",
        sectionId: text,
        visible: true,
      },
      {
        id: cta,
        presentation: { surface: "card", variant: "button", width: "contained" },
        region: "aside",
        sectionId: cta,
        visible: true,
      },
      {
        id: empty,
        presentation: { surface: "plain", variant: "prose", width: "reading" },
        region: "footer",
        sectionId: empty,
        visible: true,
      },
    ],
    schemaVersion: 1,
    title: "Paper & Form",
  },
  sections: [
    {
      document: {
        body: "Small editions and books made with care.",
        heading: "Independent print studio",
        kind: "hero",
        schemaVersion: 1,
      },
      id: hero,
    },
    {
      document: {
        body: "We print editions, assemble books and collaborate with local artists. Every edition starts with choosing the right paper for the work.\n\nOur fictional catalog reference is deliberately long: PaperAndFormIndependentPrintStudioSmallEditionCatalogueSpring.",
        heading: "The work",
        kind: "text",
        schemaVersion: 1,
      },
      id: text,
    },
    {
      document: {
        destination: { pageId: about, type: "page" },
        heading: "Visit the studio",
        kind: "cta",
        label: "Read about the studio",
        schemaVersion: 1,
      },
      id: cta,
    },
    { document: { body: "", kind: "text", schemaVersion: 1 }, id: empty },
  ],
};

const meta = {
  args: {
    content,
    hrefForPage: (id) => (id === home ? "#home" : "#about"),
    navigationLabels: { [home]: "Home", [about]: "About" },
    pageId: home,
    settings: {
      footer: "Paper & Form · Independent editions",
      homePageId: home,
      navigation: [home, about],
      schemaVersion: 1,
      theme: "light",
      title: "Paper & Form",
    },
  },
  component: PageForgePageComposition,
  parameters: { layout: "fullscreen" },
  title: "PageForge/Preview/Page Composition",
} satisfies Meta<typeof PageForgePageComposition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Populated: Story = {};
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[320px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const skip = canvas.getByRole("link", { name: "Skip to content" });
    const content = canvasElement.querySelector<HTMLElement>(
      `[id="${skip.getAttribute("href")?.slice(1)}"]`,
    )!;
    await expect(content).toHaveTextContent(
      "PaperAndFormIndependentPrintStudioSmallEditionCatalogueSpring",
    );
    await expect(content.scrollWidth).toBeLessThanOrEqual(content.clientWidth);
  },
};
export const Empty: Story = {
  args: {
    content: {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "About" },
      sections: [],
    },
    pageId: about,
  },
};

function EditableLayout(args: PageForgePageCompositionProps) {
  const [document, setDocument] = useState(args.content.document);
  return (
    <>
      <div className="p-md">
        <PageForgeLayoutPicker
          document={document}
          onChange={({ layout }) => setDocument((page) => movePageForgeLayout(page, layout))}
        />
      </div>
      <PageForgePageComposition {...args} content={{ ...args.content, document }} />
    </>
  );
}

export const LayoutChange: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=552-17269",
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Cover", { exact: true }));
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "1 section will move from Aside to Main.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Move and switch" }));
    await expect(canvas.getByRole("radio", { name: "Cover" })).toBeChecked();
  },
  render: EditableLayout,
};
