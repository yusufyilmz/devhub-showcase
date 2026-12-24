import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import type { PageForgeSectionDraft } from "@internal/types/page";

import { id, text } from "../../__mocks__/fixtures";
import { searchLayouts } from "../../catalog/sections/search-layouts";
import { readSection, serializeSection } from "../../document/sections/documents";
import { ComposedSection } from "../../renderer/ComposedSection";
import { SectionBuilder, type SectionPanel } from "./SectionBuilder";

const draft: PageForgeSectionDraft = {
  document: {
    content: [text(2), text(3)],
    header: { title: "Open day" },
    kind: "composition",
    schemaVersion: 2,
  },
  id: id(1),
};
const meta = {
  args: {
    assets: [{ bytes: 120, id: id(12), label: "Blue print", status: "approved" }],
    assetUrl: () => "/masonry/field-notes.svg",
    insertBelow: fn(),
    openBlock: fn(),
    panel: "content",
    preview: fn(),
    revision: 1,
    section: draft,
    setPanel: fn(),
  },
  component: SectionBuilder,
  id: "section-builder-sectionbuilder",
  render: function Workshop(args) {
    const [current, update] = useState(args.section);
    const [panel, setPanel] = useState<SectionPanel>(args.panel);
    const [selected, select] = useState<string | undefined>();
    return (
      <div className="min-h-screen">
        <SectionBuilder
          {...args}
          openBlock={(key) => {
            select(key);
            setPanel("content");
            args.openBlock(key);
          }}
          panel={panel}
          preview={(section, theme, focus) => {
            update(section);
            args.preview(section, theme, focus);
          }}
          section={current}
          selected={selected}
          setPanel={(next) => {
            setPanel(next);
            args.setPanel(next);
          }}
        />
        {current.document.kind === "composition" && (
          <ComposedSection
            assetUrl={args.assetUrl}
            hrefForPage={() => undefined}
            section={{ ...current, document: current.document }}
            width="contained"
          />
        )}
      </div>
    );
  },
} satisfies Meta<typeof SectionBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;
function saved(preview: typeof meta.args.preview) {
  const section = preview.mock.calls.at(-1)?.[0] as PageForgeSectionDraft;
  return readSection(serializeSection(section)).document;
}

export const BlockVisibility: Story = {
  args: {
    panel: "outline",
    section: {
      ...draft,
      document: { ...draft.document, content: [{ ...text(2), heading: "Schedule" }, text(3)] },
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const show = canvas.getByRole("switch", { name: "Show Schedule" });
    await userEvent.click(show);
    await expect(show).not.toBeChecked();
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      enabled: false,
      id: id(2),
    });
    await expect(args.openBlock).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "1 · Schedule" }));
    await expect(args.openBlock).toHaveBeenCalledWith(id(2));
  },
};

export const HeadingAndLinks: Story = {
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByText("Heading options"));
    await userEvent.click(canvas.getByRole("combobox", { name: "Heading variant" }));
    await userEvent.click(await menu.findByRole("option", { name: "library-stat" }));
    await userEvent.type(await canvas.findByRole("textbox", { name: "Accent line" }), "Print lab");
    await userEvent.click(canvas.getByText("Links and actions"));
    const actions = within(canvas.getByRole("group", { name: "Header actions" }));
    await userEvent.click(actions.getByRole("button", { name: "Add quick links" }));
    await userEvent.click(actions.getByRole("button", { name: "Add button group" }));
    await userEvent.click(actions.getByRole("switch", { name: "Show actions" }));
    const hidden = saved(args.preview as typeof meta.args.preview).header;
    await expect(hidden?.showActions).toBe(false);
    await expect(hidden?.actions?.map((a) => a.kind)).toEqual(["quick-links", "action-group"]);
    await userEvent.click(actions.getByRole("switch", { name: "Show actions" }));
    const header = saved(args.preview as typeof meta.args.preview).header;
    await expect(header?.actions).toEqual(hidden?.actions);
    await expect(header).toMatchObject({ accent: "Print lab", variant: "library-stat" });
    await expect(args.preview).toHaveBeenCalled();
  },
};
export const CardAnchorDestination: Story = {
  args: {
    section: {
      ...draft,
      document: {
        ...draft.document,
        content: [
          {
            actions: [
              {
                destination: { type: "external", url: "https://studio.test/" },
                disabled: false,
                id: id(3),
                kind: "button",
                label: "Contact us",
              },
            ],
            id: id(2),
            kind: "card",
            title: "Office hours",
          },
        ],
      },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "1 · Office hours" }));
    await userEvent.click(canvas.getByText("Links and actions"));
    const destination = canvas.getByRole("textbox", { name: "Destination" });
    const enable = canvas.getByRole("switch", { name: /Enable action · Contact us/ });
    await userEvent.clear(destination);
    await userEvent.type(destination, "#contact");
    await expect(enable).toBeChecked();
    await userEvent.click(enable);
    await expect(canvas.queryByRole("link", { name: "Contact us" })).toBeNull();
    await userEvent.click(enable);
    await expect(canvas.getByRole("link", { name: "Contact us" })).toHaveAttribute(
      "href",
      "#contact",
    );
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      actions: [{ destination: { anchor: "contact", type: "anchor" }, disabled: false }],
    });
  },
};

export const PublicRoleDestination: Story = {
  args: { section: searchLayouts([]).find(({ kind }) => kind === "Public role cards")?.draft },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "2 · Content designer" }));
    await userEvent.click(canvas.getByText("Links and actions"));
    const destination = canvas.getByRole("textbox", { name: "Destination" });
    const enable = canvas.getByRole("switch", { name: /Enable action · View sample posting/ });
    await expect(enable).toBeDisabled();
    await userEvent.clear(destination);
    await userEvent.type(destination, "http://studio.test/role");
    await expect(enable).toBeDisabled();
    await userEvent.clear(destination);
    const url = "https://studio.test/role";
    await userEvent.type(destination, url);
    await expect(canvas.queryByRole("link", { name: "View sample posting" })).toBeNull();
    await userEvent.click(enable);
    await expect(canvas.getByRole("link", { name: "View sample posting" })).toHaveAttribute(
      "href",
      url,
    );
    await userEvent.click(enable);
    await expect(canvas.getByRole("button", { name: "View sample posting" })).toBeDisabled();
    await userEvent.click(enable);
    await userEvent.clear(destination);
    await userEvent.type(destination, "#posting");
    await expect(enable).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "View sample posting" })).toBeDisabled();
  },
};

export const AuthoredMetrics: Story = {
  args: { panel: "add" },
  play: async ({ canvas, args, userEvent }) => {
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("Metrics");
    await userEvent.type(await canvas.findByRole("textbox", { name: "Value" }), "48");
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Source or context" }),
      "Printed edition",
    );
    await click("Duplicate block");
    const doc = saved(args.preview as typeof meta.args.preview);
    const group = doc.content[2];
    if (group?.kind !== "group") throw new Error("Missing metrics");
    await expect(group.collection).toBe("metrics");
    await expect(group.children).toHaveLength(2);
    await expect(group.children[0]).toMatchObject({ body: "Printed edition", description: "48" });
    await expect(group.children[0]?.id).not.toBe(group.children[1]?.id);
    await expect(doc.content.slice(0, 2)).toEqual(draft.document.content);
    await expect(args.openBlock).toHaveBeenCalled();
  },
};
export const GroupAndRestore: Story = {
  play: async ({ canvas, args, userEvent, canvasElement }) => {
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("1 · Text");
    await click("Group with next block");
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole("combobox", { name: "Group layout" }));
    await userEvent.click(await menu.findByRole("option", { name: "split" }));
    await userEvent.click(
      await canvas.findByRole("switch", { name: "Keep columns on small screens" }),
    );
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      children: draft.document.content,
      layout: "split",
      smallScreens: "keep",
    });
    await click("Ungroup");
    await waitFor(() =>
      expect(saved(args.preview as typeof meta.args.preview).content).toEqual(
        draft.document.content,
      ),
    );
  },
};
export const VideoPoster: Story = {
  args: {
    section: {
      ...draft,
      document: {
        ...draft.document,
        content: [{ id: id(4), kind: "video", title: "Studio tour", youtubeId: "1234567abcd" }],
      },
    },
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "1 · video" }));
    await userEvent.click(await canvas.findByRole("combobox", { name: "Poster image" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Blue print" }),
    );
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      poster: { alt: "Blue print", assetId: id(12) },
    });
  },
};
export const BindFormattedText: Story = {
  args: {
    collections: [
      {
        entries: [{ slug: "spring", summary: "**Summer**", tags: [], title: "Open studio" }],
        kind: "post",
        page: 1,
        slug: "news",
        tags: [],
        title: "News",
        total: 1,
      },
    ],
    section: {
      ...draft,
      document: {
        ...draft.document,
        content: [{ body: "**Monday**", format: "markdown", id: id(2), kind: "text" }],
      },
    },
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "1 · Text" }));
    const markdown = { name: "Format with Markdown" };
    await expect(await canvas.findByRole("switch", markdown)).toBeChecked();
    const menu = within(canvasElement.ownerDocument.body);
    const source = canvas.getByRole("combobox", { name: "Body source" });
    await userEvent.click(source);
    await userEvent.click(
      await menu.findByRole("option", { name: "News · Open studio · Summary" }),
    );
    const bound = saved(args.preview as typeof meta.args.preview).content[0];
    await expect(bound).toMatchObject({
      binding: { collection: "news", entry: "spring", field: "summary", kind: "post" },
      body: "**Monday**",
      id: id(2),
    });
    await expect(bound).not.toHaveProperty("format");
    await expect(canvas.queryByRole("switch", markdown)).toBeNull();
    await waitFor(() => expect(getComputedStyle(source).pointerEvents).not.toBe("none"));
    await userEvent.click(source);
    await userEvent.click(await menu.findByRole("option", { name: "Use my text" }));
    await expect(await canvas.findByRole("switch", markdown)).not.toBeChecked();
  },
};
export const FormattedLinks: Story = {
  args: {
    section: {
      ...draft,
      document: {
        ...draft.document,
        content: [
          { body: "**Monday**", id: id(2), kind: "text" },
          {
            id: id(3),
            items: [
              { destination: { anchor: "hours", type: "anchor" }, id: id(5), label: "Hours" },
            ],
            kind: "links",
          },
        ],
      },
    },
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const click = async (name: string) =>
      userEvent.click(await canvas.findByRole("button", { name }));
    await click("1 · Text");
    await userEvent.click(await canvas.findByRole("switch", { name: "Format with Markdown" }));
    await expect(canvas.getByText("Monday").tagName).toBe("STRONG");
    await click("All content");
    await click("2 · links");
    await userEvent.click(await canvas.findByRole("combobox", { name: "Link layout" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "grid" }),
    );
    if (args.section.document.kind !== "composition") throw new Error("Missing composition");
    await expect(saved(args.preview as typeof meta.args.preview).content).toEqual([
      { ...args.section.document.content[0], format: "markdown" },
      { ...args.section.document.content[1], layout: "grid" },
    ]);
  },
};

export const PublicInquiryAddress: Story = {
  args: {
    section: {
      ...draft,
      document: {
        ...draft.document,
        content: [{ body: "", id: id(2), inquiry: {}, kind: "text" }],
      },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "1 · Text" }));
    const input = await canvas.findByRole("textbox", { name: "Public email for inquiries" });
    await userEvent.type(input, "print");
    await expect(await canvas.findByText("Enter one valid email address.")).toBeVisible();
    await userEvent.type(input, "@example.test");
    await expect(canvas.queryByText("Enter one valid email address.")).toBeNull();
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      inquiry: { recipient: "print@example.test" },
    });
    await userEvent.clear(input);
    await expect(saved(args.preview as typeof meta.args.preview).content[0]).toMatchObject({
      inquiry: {},
    });
  },
};
