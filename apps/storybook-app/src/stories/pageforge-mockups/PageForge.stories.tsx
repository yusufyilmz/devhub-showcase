import type { ReactElement } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, screen, waitFor, within } from "storybook/test";

import { readPage, renderPage, serializePage } from "@internal/pageforge/pages";
import type { PageForgeSectionDraft } from "@internal/types/page";

import { allocate, examples, images } from "./builder/fixtures";
import { LocalStudy } from "./builder/LocalStudy";
import { isPageSnapshot, isSectionSnapshot } from "./builder/local-draft";
import { PageBuilderStudy } from "./builder/PageBuilderStudy";
import { createPage, type Item, type Slot, toPageDraft } from "./builder/page-model";
import { SectionPlayground } from "./builder/SectionPlayground";
import { SectionPreview } from "./builder/SectionPreview";

const meta = {
  component: SectionPlayground,
  id: "pageforge",
  parameters: { controls: { disable: true }, layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Trials/Builders",
} satisfies Meta<typeof SectionPlayground>;
export default meta;
type Story = StoryObj<typeof meta>;

async function drop(from: HTMLElement, to: HTMLElement) {
  const dataTransfer = new DataTransfer();
  await fireEvent.dragStart(from, { dataTransfer });
  await fireEvent.dragOver(to, { dataTransfer });
  await fireEvent.drop(to, { dataTransfer });
  await fireEvent.dragEnd(from, { dataTransfer });
}

export const Editor: Story = {
  play: async ({ canvas }) => {
    const editor = await canvas.findByRole("main");
    if (editor.closest('[data-local-draft="restored"]')) {
      await expect(editor).toBeVisible();
      return;
    }
    await expect(canvas.getByRole("region", { name: "Insert content" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Hide Row 2" })).toBeEnabled();
    await expect(canvas.getByRole("tab", { name: "Layout" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
  render: () => (
    <LocalStudy name="editor" validate={isSectionSnapshot}>
      {(draft) => <SectionPlayground editor local={draft} />}
    </LocalStudy>
  ),
};

export const SimpleEditor: Story = {
  play: async ({ canvas }) => {
    const editor = await canvas.findByRole("main");
    if (editor.closest('[data-local-draft="restored"]')) {
      await expect(editor).toBeVisible();
      return;
    }
    for (const name of ["Add", "Outline", "Section", "Design"]) {
      await expect(canvas.getByRole("button", { name })).toHaveAttribute("aria-expanded", "false");
    }
    await expect(canvas.queryByRole("complementary")).toBeNull();
    await expect(canvas.queryByRole("region", { name: "Insert content" })).toBeNull();
    await expect(canvas.getByRole("button", { name: "Edit image Seasonal lunch" })).toBeVisible();
  },
  render: () => (
    <LocalStudy name="simple-editor" validate={isSectionSnapshot}>
      {(draft) => <SectionPlayground editor local={draft} simple />}
    </LocalStudy>
  ),
};

export const PageBuilder: Story = {
  play: async ({ canvas }) => {
    const editor = await canvas.findByRole("main");
    if (editor.closest('[data-local-draft="restored"]')) {
      await expect(editor).toBeVisible();
      return;
    }
    const desktop = canvas.getByRole("button", { name: "Desktop" });
    await expect(desktop).toHaveTextContent("Desktop");
    await expect(desktop).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("button", { name: "Fit" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("separator", { name: "Resize columns 1 and 2" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Edit text Mira Sato" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
  },
  render: () => (
    <LocalStudy name="page-builder" validate={isPageSnapshot}>
      {(draft) => <PageBuilderStudy local={draft} />}
    </LocalStudy>
  ),
};

export const PageBuilderDesktop: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    if (window.matchMedia("(max-width: 980px)").matches) {
      await expect(button("Outline")).toHaveAttribute("aria-expanded", "false");
      return;
    }
    await expect(button("Sidebars")).toHaveAttribute("aria-pressed", "true");
    const outline = canvas.getByRole("complementary", { name: "Page structure" });
    const inspector = canvas.getByRole("complementary", { name: "Inspector" });
    const device = button("Desktop").getBoundingClientRect();
    await expect(outline.getBoundingClientRect().right).toBeLessThan(device.left);
    await expect(inspector.getBoundingClientRect().left).toBeGreaterThan(device.right);
    await click("Select Profile");
    await expect(canvas.getByRole("textbox", { name: "Heading" })).toHaveValue("Mira Sato");
    await click("Sidebars");
    await expect(canvas.queryByRole("complementary")).toBeNull();
    await click("Sidebars");
    await expect(canvas.getByRole("textbox", { name: "Heading" })).toHaveValue("Mira Sato");
    await click("Phone");
    await expect(canvas.queryByRole("complementary")).toBeNull();
    await expect(button("Outline")).toHaveAttribute("aria-expanded", "false");
    await click("Desktop");
    await expect(button("Sidebars")).toHaveAttribute("aria-pressed", "true");
    await expect(button("Undo")).toBeDisabled();
    await click("Back to page");
    await expect(canvas.getByRole("radio", { name: "Normal" })).toBeChecked();
    await click("Design");
    await click("Mode: dark");
    await click("Color");
    const palette = canvas.getByRole("group", { name: "Brand palette" });
    await userEvent.click(within(palette).getByRole("radio", { name: "Copper" }));
    await click("Font");
    await click("Font: Editorial Serif");
    const site = button("Edit Profile").closest("[data-brand]");
    await expect(site).toHaveAttribute("data-brand", "copper");
    await expect(site).toHaveAttribute("data-mode", "dark");
    await expect(site).toHaveAttribute("data-font", "serif");
    await click("Select Profile");
    await click("Design");
    await click("Color");
    await userEvent.click(
      within(canvas.getByRole("group", { name: "Brand palette" })).getByRole("radio", {
        name: "Emerald",
      }),
    );
    await expect(button("Edit Profile").closest("[data-brand]")).toHaveAttribute(
      "data-brand",
      "emerald",
    );
    await expect(button("Edit Work").closest("[data-brand]")).toHaveAttribute(
      "data-brand",
      "copper",
    );
    await click("Inherit page theme");
    await expect(button("Edit Profile").closest("[data-brand]")).toHaveAttribute(
      "data-brand",
      "copper",
    );
    await userEvent.click(canvas.getByRole("button", { name: /Page theme/ }));
    await expect(button("Mode: dark")).toHaveAttribute("aria-pressed", "true");
  },
  render: () => <PageBuilderStudy initialSidebars />,
};

export const PageDesign: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Design");
    await expect(button("Theme")).toHaveAttribute("aria-pressed", "true");
    for (const name of ["Color", "Font", "Spacing", "Surface", "Motion", "Effects", "Layout"]) {
      await click(name);
      await expect(button(name)).toHaveAttribute("aria-pressed", "true");
      await expect(canvas.queryByRole("button", { name: "Mode: dark" })).toBeNull();
    }
    await expect(button("Undo")).toBeDisabled();
    await click("Spacing");
    await click("Spacing: Spacious");
    const hero = button("Edit Hero").closest("[data-padding]");
    await expect(hero).toHaveAttribute("data-padding", "roomy");
    await click("Layout");
    await expect(canvas.getByRole("radio", { name: "Roomy" })).toBeChecked();
    await click("Surface");
    await click("Surface: Translucent");
    await expect(hero).toHaveAttribute("data-surface", "translucent");
    await click("Effects");
    await click("Effect intensity: Expressive");
    await expect(hero).toHaveAttribute("data-effect-intensity", "expressive");
    await click("Undo");
    await expect(hero).not.toHaveAttribute("data-effect-intensity", "expressive");
    await click("Redo");
    await expect(hero).toHaveAttribute("data-effect-intensity", "expressive");
    if (button("Design").getAttribute("aria-expanded") === "false") await click("Design");
    await click("Theme");
    canvas.getByRole("heading", { name: "About theme" }).scrollIntoView({ block: "nearest" });
  },
  render: () => <PageBuilderStudy initialSidebars />,
};

export const PageActions: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Select Hero");
    await click("Add column right");
    await expect(canvas.getByText("Insert right of Hero")).toBeVisible();
    await click("Outline");
    await click("Add");
    await expect(canvas.getByText("Page layout")).toBeVisible();
    await expect(button("Undo")).toBeDisabled();
    await click("Add column right");
    await expect(canvas.getByText("Insert right of Hero")).toBeVisible();
    await click("Add FAQ");
    await expect(button("Edit FAQ")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Add column left" })).toBeNull();
    await click("Undo");
    await expect(canvas.queryByRole("button", { name: "Edit FAQ" })).toBeNull();
    await click("Select Hero");
    await click("Hide selected item");
    await expect(canvas.queryByRole("button", { name: "Edit Hero" })).toBeNull();
    await click("Show hidden Hero");
    await click("Delete selected item");
    await expect(canvas.queryByRole("button", { name: "Edit Hero" })).toBeNull();
    await click("Undo");
    await click("Select Hero");
  },
  render: () => <PageBuilderStudy initialSidebars />,
};

export const SectionDesign: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Design");
    await userEvent.click(canvas.getByRole("radio", { name: "Section" }));
    await click("Theme");
    await userEvent.click(canvas.getByRole("radio", { name: "Paper" }));
    const selected = button("Edit Event options").closest("[data-portfolio-theme]");
    await expect(selected).toHaveAttribute("data-portfolio-theme", "paper");
    await expect(button("Edit Header").closest('[data-portfolio-theme="paper"]')).toBeNull();
    await click("Effects");
    await click("Glow");
    await click("Glow blur: 38px");
    await expect(selected).toHaveAttribute("data-effect-glow-blur", "38px");
    await click("Layout");
    await expect(canvas.getByRole("radio", { name: "Grid" })).toBeChecked();
    await click("Inherit page theme");
    await expect(selected).not.toHaveAttribute("data-portfolio-theme", "paper");
    await expect(selected).not.toHaveAttribute("data-effect-glow-blur");
    await click("Undo");
    await expect(selected).toHaveAttribute("data-effect-glow-blur", "38px");
    await click("Design");
    await click("Spacing");
    await click("Container: Small");
    await expect(selected).toHaveAttribute("data-container-size", "small");
    await click("Theme");
    canvas.getByText("Apply to").scrollIntoView({ block: "nearest" });
  },
};

export const SectionActions: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await userEvent.click(canvas.getByRole("radio", { name: "Desktop" }));
    await click("Design");
    await expect(button("Add")).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("separator", { name: "Resize columns 1 and 2" })).toBeVisible();
    for (const name of ["Add row above", "Add row below", "Add column left", "Add column right"]) {
      await click(name);
      await expect(button("Add")).toHaveAttribute("aria-expanded", "true");
      const empty = button("Add section").getBoundingClientRect();
      const original = button("Edit Event options").getBoundingClientRect();
      if (name.endsWith("above")) await expect(empty.top).toBeLessThan(original.top);
      if (name.endsWith("below")) await expect(empty.top).toBeGreaterThan(original.top);
      if (name.endsWith("left")) await expect(empty.left).toBeLessThan(original.left);
      if (name.endsWith("right")) await expect(empty.left).toBeGreaterThan(original.left);
      if (name === "Add column left") {
        await click("Edit Event options");
        await expect(canvas.queryByRole("button", { name: "Add column right" })).toBeNull();
        await expect(button("Add row above")).toBeVisible();
      }
      await click("Undo");
      await click("Edit Event options");
    }
    await click("Hide selected item");
    await expect(canvas.queryByRole("button", { name: "Edit Event options" })).toBeNull();
    await click("Show hidden item");
    await click("Edit Event options");
    await click("Delete selected item");
    await expect(canvas.queryByRole("button", { name: "Edit Event options" })).toBeNull();
    await click("Undo");
    await click("Edit Event options");
    await click("Close panel");
    await expect(button("Add column left")).toBeVisible();
  },
};

export const OpenSectionBuilder: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    canvas.getByRole("button", { name: "Edit section · Hero" }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("heading", { name: /Section Builder/ })).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Done" })).toBeEnabled();
    await click("Design");
    await click("Mode: dark");
    await click("Done");
    const mode = (name: string) => canvas.getByRole("button", { name }).closest("[data-mode]");
    await expect(mode("Edit Hero")).toHaveAttribute("data-mode", "dark");
    await expect(mode("Edit Work")).toHaveAttribute("data-mode", "light");
    await click("Undo");
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    canvas.getByRole("button", { name: "Edit section · Hero" }).focus();
    await userEvent.keyboard("{Enter}");
  },
  render: () => <PageBuilderStudy />,
};

export const EditSectionFromPage: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Edit Profile");
    await click("Edit section");
    await expect(canvas.getByRole("heading", { name: /Section Builder/ })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Edit Work" })).toBeNull();
    await click("Edit text Mira Sato");
    const field = await screen.findByRole("textbox", { name: "Edit heading" });
    await userEvent.clear(field);
    await userEvent.type(field, "Mira Studio{Enter}");
    await click("Add");
    await click("Add Card");
    await click("Done");
    await expect(button("Edit text Mira Studio")).toBeVisible();
    await expect(button("Edit card New card")).toBeVisible();
    await expect(button("Edit Work")).toBeVisible();
    await click("Undo");
    await expect(button("Edit text Mira Sato")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Edit card New card" })).toBeNull();
    await expect(button("Undo")).toBeDisabled();
    await click("Redo");
    await click("Edit Profile");
    await click("Edit section");
    await expect(button("Edit text Mira Studio")).toBeVisible();
    await click("Add");
    await click("Add Text");
    await click("Cancel");
    await expect(canvas.queryByRole("button", { name: "Edit text A little more" })).toBeNull();
    await expect(button("Edit card New card")).toBeVisible();
    await click("Undo");
    await expect(button("Undo")).toBeDisabled();
    await click("Redo");
  },
  render: () => <PageBuilderStudy />,
};

export const SectionLayoutFromPage: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Add first section");
    await click("Add Gallery");
    await click("Edit Gallery");
    await click("Edit section");
    await click("Edit image Seasonal lunch");
    await userEvent.click(screen.getByRole("button", { name: "Use Olive and ember" }));
    const zoom = screen.getByRole("slider", { name: "Crop zoom" });
    zoom.focus();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.click(screen.getByRole("button", { name: "Apply image" }));
    await click("Outline");
    await click("Add column");
    await click("Add");
    await click("Add Card");
    await click("Done");
    await expect(button("Edit card New card")).toBeVisible();
    await expect(button("Edit Gallery")).toBeVisible();
    await click("Edit Gallery");
    await click("Edit section");
    await click("Outline");
    await expect(button("Edit card New card")).toBeVisible();
    await expect(canvas.getByRole("separator", { name: "Resize columns 1 and 2" })).toBeVisible();
    await click("Outline");
    await click("Edit image Seasonal lunch");
    await expect(screen.getByRole("slider", { name: "Crop zoom" })).toHaveAttribute(
      "aria-valuenow",
      "105",
    );
    await userEvent.keyboard("{Escape}");
    await click("Done");
    await click("Undo");
    await expect(button("Edit image Seasonal lunch")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Edit card New card" })).toBeNull();
  },
  render: () => <PageBuilderStudy blank initialSidebars />,
};

export const ReturnToPagePosition: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Contact");
    const viewport = () => button("Edit Contact").closest("[data-device]");
    await waitFor(() => expect(viewport()?.scrollTop).toBeGreaterThan(0));
    const top = viewport()?.scrollTop ?? 0;
    await click("Edit Contact");
    await click("Edit section");
    await click("Preview");
    await click("Done");
    await waitFor(() => expect(button("Edit Contact")).toHaveFocus());
    await expect(viewport()?.scrollTop).toBeCloseTo(top, 0);
    await expect(button("Undo")).toBeDisabled();
  },
  render: () => <PageBuilderStudy />,
};

export const PageCatalog: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add first section");
    await click("Browse all");
    const dialog = within(await screen.findByRole("dialog"));
    await userEvent.click(dialog.getByRole("button", { name: "Services" }));
    await userEvent.click(dialog.getByRole("radio", { name: "Stack" }));
    const filter = dialog.getByRole("searchbox");
    await userEvent.type(filter, "absent");
    await expect(dialog.getByRole("status")).toHaveTextContent("No matches");
    await expect(dialog.getByRole("region", { name: "Services preview" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Add Services" })).toBeDisabled();
    await userEvent.click(dialog.getByRole("button", { name: "Clear filter" }));
    await userEvent.click(dialog.getByRole("button", { name: "Add Services" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await click("Edit Services");
    const layout = within(canvas.getByRole("radiogroup", { name: "Layout" }));
    await expect(layout.getByRole("radio", { name: "Stack" })).toBeChecked();
    await click("Undo");
    await expect(canvas.getByRole("button", { name: "Add first section" })).toBeVisible();
    await click("Add first section");
    await click("Browse all");
    const fresh = within(await screen.findByRole("dialog"));
    await userEvent.click(fresh.getByRole("button", { name: "Services" }));
    await expect(fresh.getByRole("radio", { name: "Grid" })).toBeChecked();
    fresh.getByText("Search library").scrollIntoView({ block: "nearest" });
  },
  render: () => <PageBuilderStudy blank initialSidebars />,
};

export const SectionCatalog: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Edit Header");
    await click("Add");
    await click("Browse all");
    const dialog = within(await screen.findByRole("dialog"));
    await userEvent.type(dialog.getByRole("searchbox"), "services");
    await userEvent.click(dialog.getByRole("button", { name: "Services" }));
    await expect(dialog.getByRole("button", { name: "Replace with Services" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await click("Edit Event options");
    await click("Add");
    await click("Browse all");
    const catalog = within(await screen.findByRole("dialog"));
    await userEvent.click(catalog.getByRole("button", { name: "FAQ section" }));
    await userEvent.click(catalog.getByRole("button", { name: "Replace with FAQ" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(canvas.queryByRole("button", { name: "Edit Event options" })).toBeNull();
    await click("Undo");
    await expect(canvas.getByRole("button", { name: "Edit Event options" })).toBeVisible();
  },
};

export const PageComponentCustomizer: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add first section");
    await click("Add Gallery");
    await click("Edit Gallery");
    await userEvent.click(canvas.getByRole("tab", { name: "Customize" }));
    await userEvent.click(canvas.getByRole("radio", { name: "Carousel" }));
    await expect(canvas.getByRole("region", { name: "Gallery" })).toBeVisible();
    await click("Undo");
    await expect(canvas.queryByRole("region", { name: "Gallery" })).toBeNull();
    await click("Redo");
    await click("Edit Gallery");
    await userEvent.click(canvas.getByRole("tab", { name: "Customize" }));
    await expect(canvas.getByRole("region", { name: "Gallery" })).toBeVisible();
  },
  render: () => <PageBuilderStudy blank initialSidebars />,
};

export const SectionComponentCustomizer: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit Event options" }));
    await userEvent.click(canvas.getByRole("tab", { name: "Customize" }));
    // A selector can open outside the drawer before the pointer comes up.
    await fireEvent.pointerDown(canvas.getByRole("tab", { name: "Customize" }));
    await fireEvent.click(canvas.getByRole("main"), { detail: 1 });
    await userEvent.click(canvas.getByRole("combobox", { name: "Component" }));
    await userEvent.click(await screen.findByRole("option", { name: "Catering" }));
    await userEvent.click(await canvas.findByRole("radio", { name: "Italic" }));
    const heading = (name: string) => canvas.getByRole("button", { name: `Edit text ${name}` });
    await expect(heading("Catering")).toHaveStyle({ fontStyle: "italic" });
    await expect(heading("Private dining")).not.toHaveStyle({ fontStyle: "italic" });
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(heading("Catering")).not.toHaveStyle({ fontStyle: "italic" });
    await userEvent.click(canvas.getByRole("button", { name: "Section" }));
    await expect(canvas.getByRole("tab", { name: "Customize" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    canvas.getByRole("heading", { name: "Event options" }).scrollIntoView({ block: "nearest" });
  },
};

export const PageSectionLayout: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add first section");
    await click("Add Services");
    await click("Edit Services");
    const layout = canvas.getByRole("radiogroup", { name: "Layout" });
    const stack = within(layout).getByRole("radio", { name: "Stack" });
    await userEvent.click(stack);
    await expect(stack).toBeChecked();
    await click("Undo");
    await expect(canvas.getByRole("radio", { name: "Grid" })).toBeChecked();
  },
  render: () => <PageBuilderStudy blank initialSidebars />,
};

export const PageBuilderPhone: Story = {
  play: async ({ canvas }) => {
    const phone = canvas.getByRole("button", { name: "Phone" });
    await expect(phone).toHaveTextContent("Phone");
    await expect(phone).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.queryByRole("separator", { name: "Resize columns 1 and 2" })).toBeNull();
    const tools = ["Add", "Outline", "Page", "Design"].map((name) =>
      canvas.getByRole("button", { name }).getBoundingClientRect(),
    );
    await expect(tools[0].top).toBeGreaterThan(window.innerHeight - 100);
    for (const [i, tool] of tools.entries()) {
      await expect(tool.top).toBe(tools[0].top);
      if (i) await expect(tool.left).toBeGreaterThan(tools[i - 1].left);
    }
  },
  render: () => <PageBuilderStudy initialPhone />,
};

export const BlankBuilder: Story = {
  play: async ({ canvas }) => {
    const editor = await canvas.findByRole("main");
    if (editor.closest('[data-local-draft="restored"]')) {
      await expect(editor).toBeVisible();
      return;
    }
    await expect(canvas.getByRole("button", { name: "Desktop" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Add first section" })).toBeVisible();
  },
  render: () => (
    <LocalStudy name="blank-builder" validate={isPageSnapshot}>
      {(draft) => <PageBuilderStudy blank local={draft} />}
    </LocalStudy>
  ),
};

export const BuildFromBlank: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add first section");
    await click("Add Hero");
    await click("Add");
    await click("Add profile and work split");
    await click("Add");
    await click("Add Contact");
    await click("Outline");
    await expect(canvas.getByRole("button", { name: "Select Group 3" })).toBeVisible();
    await click("Close panel");
    await click("Preview");
    await expect(canvas.getByRole("heading", { name: "Selected work" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Let’s work together." })).toBeVisible();
    await click("Edit page");
    await click("Undo");
    await expect(canvas.queryByRole("heading", { name: /Let’s work/ })).toBeNull();
    await click("Redo");
    await expect(
      canvas.getByRole("button", { name: "Edit text Let’s work together." }),
    ).toBeVisible();
  },
  render: () => <PageBuilderStudy blank />,
};

export const PageLayout: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Phone");
    await click("75%");
    await click("Preview");
    await expect(canvas.queryByRole("button", { name: "Outline" })).toBeNull();
    await click("Edit page");
    await click("Desktop");
    await click("Fit");
    await expect(button("Undo")).toBeDisabled();
    const handle = canvas.getByRole("separator", { name: "Resize columns 1 and 2" });
    handle.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(handle).toHaveAttribute("aria-valuenow", "40");
    await click("Undo");
    await expect(handle).toHaveAttribute("aria-valuenow", "35");
    await click("Edit Profile");
    await userEvent.type(canvas.getByRole("textbox", { name: "Heading" }), " Studio");
    await click("Back to page");
    await expect(button("Edit text Mira Sato Studio")).toBeVisible();
    await click("Undo");
    await expect(button("Edit text Mira Sato")).toBeVisible();
  },
  render: () => <PageBuilderStudy />,
};

export const PagePanels: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Page dark");
    await expect(button("Page dark")).toHaveAttribute("aria-pressed", "true");
    await expect(button("Undo")).toBeDisabled();
    await click("Page light");
    await click("Outline");
    const visibility = canvas.getByRole("switch", { name: "Show Profile" });
    await userEvent.click(visibility);
    await expect(visibility).not.toBeChecked();
    await expect(canvas.queryByRole("button", { name: "Edit Profile" })).toBeNull();
    await userEvent.click(visibility);
    await click("Select Group 2");
    await expect(canvas.getByRole("radio", { name: "Split" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Single" }));
    await click("Cancel");
    await expect(canvas.getByRole("radio", { name: "Split" })).toBeChecked();
  },
  render: () => <PageBuilderStudy />,
};

export const PageTemplates: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Add first section");
    await click("Add Heading");
    await expect(button("Edit text Selected work, 2024–2026")).toBeVisible();
    await click("Add");
    await click("Add Rich Text");
    await expect(button("Edit text Watch the workarounds")).toBeVisible();
    await click("Edit Rich Text");
    await expect(canvas.getByRole("link", { name: /Text · Reading column/ })).toHaveAttribute(
      "href",
      expect.stringContaining("node-id=435-5445"),
    );
    await click("Undo");
    await expect(canvas.queryByRole("button", { name: "Edit Rich Text" })).toBeNull();
    await click("Add");
    await expect(canvas.getByRole("link", { name: "Section Templates" })).toHaveAttribute(
      "href",
      expect.stringContaining("node-id=3352-36045"),
    );
  },
  render: () => <PageBuilderStudy blank />,
};

export const PageSwitching: Story = {
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Edit Profile");
    await userEvent.type(canvas.getByRole("textbox", { name: "Heading" }), " Studio");
    await click("Back to page");
    await click("Pages · About");
    await userEvent.type(await screen.findByRole("textbox", { name: "Page name" }), "Process");
    await userEvent.click(screen.getByRole("button", { name: "Add page" }));
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(canvas.queryByText("Mira Sato Studio")).toBeNull();
    await click("Add first section");
    await click("Add Services");
    await expect(canvas.getByRole("button", { name: "Edit text Private dining" })).toBeVisible();
    await click("Pages · Process");
    await userEvent.click(await screen.findByRole("button", { name: "About" }));
    await expect(canvas.getByRole("button", { name: "Edit text Mira Sato Studio" })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Edit text Private dining" })).toBeNull();
    await click("Undo");
    await expect(canvas.getByRole("button", { name: "Edit text Mira Sato" })).toBeVisible();
  },
  render: () => <PageBuilderStudy />,
};

export const PageColumns: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(button(name));
    await click("Add");
    await drop(button("Add FAQ"), button("Edit Work"));
    await expect(button("Edit FAQ")).toBeVisible();
    await click("Undo");
    await expect(canvas.queryByRole("button", { name: "Edit FAQ" })).toBeNull();
    await click("Phone");
    await click("Outline");
    await click("Select Profile");
    await click("Group 2 · Right");
    await expect(button("Add to Group 2 · Left")).toBeVisible();
    await click("Back to page");
    await click("Add to Group 2 · Left");
    await click("Add Gallery");
    await expect(button("Edit image Seasonal lunch")).toBeVisible();
    await click("Undo");
    await click("Undo");
    await expect(canvas.queryByRole("button", { name: "Add to Group 2 · Left" })).toBeNull();
  },
  render: () => <PageBuilderStudy />,
};

export const FloatingTools: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const tool = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(tool(name));
    const tools = ["Outline", "Design", "Section", "Add"];
    await document.fonts.ready;
    const bounds = () => {
      const photo = tool("Edit image Seasonal lunch");
      return [
        ...tools.map((name) => tool(name).getBoundingClientRect().toJSON()),
        photo.closest("[data-phone]")?.getBoundingClientRect().toJSON(),
        photo.getBoundingClientRect().toJSON(),
        tool("Edit text Olive Kitchen").getBoundingClientRect().toJSON(),
      ];
    };
    const original = bounds();
    for (const name of tools) {
      await click(name);
      await expect(tool(name)).toHaveAttribute("aria-expanded", "true");
      const transitions = canvas.getByRole("main").getAnimations({ subtree: true });
      await Promise.all(
        transitions
          .filter((a) => a instanceof CSSTransition && a.transitionProperty === "translate")
          .map((a) => a.finished),
      );
      await expect(bounds()).toEqual(original);
    }
    await userEvent.click(canvas.getByRole("radio", { name: "Sections" }));
    await click("Close panel");
    await expect(bounds()).toEqual(original);
    await expect(tool("Add")).toHaveFocus();
    await expect(canvas.queryByRole("region", { name: "Insert content" })).toBeNull();
    await userEvent.keyboard("{Enter}");
    await expect(tool("Close panel")).toHaveFocus();
    await expect(canvas.getByRole("radio", { name: "Sections" })).toBeChecked();
    await click("Design");
    await expect(canvas.queryByRole("region", { name: "Insert content" })).toBeNull();
    await expect(tool("Design")).toHaveAttribute("aria-expanded", "true");
    await click("Color");
    const palette = canvas.getByRole("group", { name: "Brand palette" });
    await userEvent.click(within(palette).getByRole("radio", { name: "Copper" }));
    await click("Edit text Private dining");
    const title = await screen.findByRole("textbox", { name: "Edit title" });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(title).not.toBeInTheDocument());
    await expect(tool("Design")).toHaveAttribute("aria-expanded", "false");
    await click("Design");
    await click("Edit card Private dining");
    await expect(tool("Design")).toHaveAttribute("aria-expanded", "false");
    await expect(tool("Section")).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("tab", { name: "Customize" }));
    await userEvent.keyboard("{Escape}");
    await expect(tool("Section")).toHaveFocus();
    await click("Section");
    await expect(canvas.getByRole("tab", { name: "Customize" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await click("Outline");
    await expect(canvas.queryByRole("complementary", { name: "Properties" })).toBeNull();
    await waitFor(() => expect(tool("Add column")).toBeVisible());
    await click("Preview");
    await expect(canvas.queryByRole("button", { name: "Outline" })).toBeNull();
    await click("Edit layout");
    await expect(tool("Outline")).toHaveAttribute("aria-expanded", "false");
  },
};

export const SwitchEditors: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const tool = (name: string) => canvas.getByRole("button", { name });
    const click = (name: string) => userEvent.click(tool(name));
    await click("Outline");
    await userEvent.click(canvas.getByRole("heading", { name: "PageForge" }));
    await expect(tool("Outline")).toHaveAttribute("aria-expanded", "false");
    await click("Add");
    await click("Browse all");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search library" }), "Card");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tool("Add")).toHaveAttribute("aria-expanded", "true"));
    await click("Edit Gallery");
    await expect(tool("Section")).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("heading", { name: "Gallery" })).toBeVisible();
    await click("Edit card Catering");
    await expect(canvas.getByRole("textbox", { name: "Title" })).toHaveValue("Catering");
    await click("Edit card Private dining");
    await expect(canvas.getByRole("textbox", { name: "Title" })).toHaveValue("Private dining");
    await click("Edit image Seasonal lunch");
    await waitFor(() => expect(screen.getByRole("button", { name: "Apply image" })).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tool("Section")).toHaveAttribute("aria-expanded", "false"));
  },
};

export const SimpleEditorPanels: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await userEvent.click(canvas.getByRole("radio", { name: "Desktop" }));
    await click("Outline");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Add column" })).toBeVisible());
    const handle = canvas.getByRole("separator", { name: "Resize rows 1 and 2" });
    const before = handle.getBoundingClientRect().top;
    handle.focus({ preventScroll: true });
    await userEvent.keyboard("{ArrowUp}");
    await expect(handle.getBoundingClientRect().top).toBeLessThan(before);
    await click("Undo");
    await expect(handle).not.toBeInTheDocument();
    await click("Outline");
    const restored = canvas.getByRole("separator", { name: "Resize rows 1 and 2" });
    await expect(restored.getBoundingClientRect().top).toBe(before);
    await click("Add column");
    await click("Add section");
    await expect(canvas.queryByRole("complementary", { name: "Page layout" })).toBeNull();
    const empty = canvas.getByRole("button", { name: "Add section" });
    await expect(empty.getBoundingClientRect().height).toBeGreaterThan(60);
    await click("Add Card");
    await expect(canvas.getByRole("button", { name: "Edit card New card" })).toBeVisible();
    await click("Edit card Private dining");
    await expect(canvas.getByRole("textbox", { name: "Title" })).toHaveValue("Private dining");
    await expect(canvas.queryByRole("region", { name: "Insert content" })).toBeNull();
    await click("Close panel");
    await expect(canvas.queryByRole("complementary")).toBeNull();
  },
};

export const EditGalleryImage: Story = {
  args: { editor: true, simple: true },
  play: async ({ canvas, userEvent }) => {
    const original = canvas.getByRole("button", { name: "Edit image Seasonal lunch" });
    const click = (name: string) => userEvent.click(screen.getByRole("button", { name }));
    await userEvent.hover(original);
    await userEvent.click(original);
    await click("Use Olive and ember");
    const zoom = screen.getByRole("slider", { name: "Crop zoom" });
    zoom.focus();
    await userEvent.keyboard("{ArrowRight}");
    const caption = screen.getByRole("textbox", { name: "Caption" });
    await userEvent.clear(caption);
    await userEvent.type(caption, "Family dinner");
    const alt = screen.getByRole("textbox", { name: "Alt text" });
    await userEvent.clear(alt);
    await userEvent.type(alt, "Dinner on the terrace");
    await click("Apply image");
    await expect(canvas.getByRole("img", { name: "Dinner on the terrace" })).toHaveAttribute(
      "src",
      expect.stringContaining("olive-ember"),
    );
    await expect(canvas.getByRole("button", { name: "Edit text Family dinner" })).toBeVisible();
    await click("Undo");
    await expect(original).toBeVisible();
    await click("Redo");
    await click("Edit image Family dinner");
    await expect(screen.getByRole("slider", { name: "Crop zoom" })).toHaveAttribute(
      "aria-valuenow",
      "105",
    );
    await click("Reset crop");
    await click("Cancel");
    await click("Preview");
    await expect(canvas.getByText("Family dinner")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: /Edit image/ })).toBeNull();
  },
};

export const InvalidImage: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const edit = canvas.getByRole("button", { name: "Edit image Seasonal lunch" });
    await userEvent.click(edit);
    await userEvent.upload(
      screen.getByLabelText("Replace image", { selector: 'input[type="file"]' }),
      new File(["broken"], "test.png", { type: "image/png" }),
    );
    const error = await screen.findByText("This image could not be opened. Try another file.");
    await waitFor(() => expect(error).toBeVisible());
    await expect(screen.getByRole("button", { name: "Apply image" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await expect(edit).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
  },
};

export const EditText: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const text = canvas.getByRole("button", { name: "Edit text Private dining" });
    await userEvent.hover(text);
    await userEvent.click(text);
    const field = await screen.findByRole("textbox", { name: "Edit title" });
    await userEvent.clear(field);
    await userEvent.type(field, "chef table");
    await userEvent.keyboard("{Escape}");
    await expect(text).toHaveTextContent("Private dining");
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await userEvent.click(text);
    const input = await screen.findByRole("textbox", { name: "Edit title" });
    await userEvent.clear(input);
    await userEvent.type(input, "chef table");
    await userEvent.click(screen.getByRole("button", { name: "Format" }));
    await userEvent.click(screen.getByRole("button", { name: "Title case" }));
    await expect(text).toHaveTextContent("Private dining");
    await userEvent.click(screen.getByRole("button", { name: "Apply text" }));
    await expect(text).toHaveTextContent("Chef Table");
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(text).toHaveTextContent("Private dining");
    await userEvent.click(canvas.getByRole("button", { name: "Edit text Olive Kitchen" }));
    const heading = await screen.findByRole("textbox", { name: "Edit heading" });
    await userEvent.clear(heading);
    await userEvent.type(heading, "Kitchen studio{Enter}");
    await expect(canvas.getByRole("button", { name: "Edit text Kitchen studio" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
  },
};

export const TextSuggestions: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const description = canvas.getByRole("button", { name: /^Edit text Seasonal menus/ });
    const click = (name: string) => userEvent.click(screen.getByRole("button", { name }));
    await fireEvent.contextMenu(description);
    const field = await screen.findByRole("textbox", { name: "Edit description" });
    await userEvent.clear(field);
    await userEvent.type(field, "this are  the the menu{Shift>}{Enter}{/Shift}for two");
    await click("Fix grammar");
    await click("Use suggestion");
    await expect(field).toHaveValue("This is the menu\nFor two");
    await click("Ask AI");
    await click("Make inviting");
    await expect(screen.getByText(/Discover this is the menu/)).toBeVisible();
    await expect(description).toHaveTextContent(/^Seasonal menus/);
    await click("Cancel text");
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
  },
};

export const EditServiceCard: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const field = (name: string) => canvas.getByRole("textbox", { name });
    const tab = (name: string) => userEvent.click(canvas.getByRole("tab", { name }));
    const choose = (name: string) => userEvent.click(canvas.getByRole("radio", { name }));
    await userEvent.click(button("Edit card Private dining"));
    await expect(field("Title")).toHaveValue("Private dining");
    await expect(field("Subtitle")).toHaveValue("A room of your own.");
    await userEvent.clear(field("Title"));
    await userEvent.type(field("Title"), "Chef’s table");
    await expect(button("Edit card Chef’s table")).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button("Undo"));
    await expect(field("Title")).toHaveValue("Private dining");
    await userEvent.click(button("Redo"));
    await tab("Customize");
    await userEvent.click(button("Font: Editorial Serif"));
    await choose("Italic");
    await userEvent.click(button("Mode: dark"));
    await choose("Glass");
    await userEvent.click(button("Font: Page default"));
    await expect(button("Font: Page default")).toHaveAttribute("aria-pressed", "true");
    await expect(button("Mode: dark")).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("radio", { name: "Glass" })).toBeChecked();
    await userEvent.click(button("Font: Editorial Serif"));
    await userEvent.click(button("Edit card Catering"));
    await expect(field("Title")).toHaveValue("Catering");
    await userEvent.click(button("Add another card"));
    await expect(field("Title")).toHaveValue("New card");
    await userEvent.click(button("Preview"));
    const heading = canvas.getByRole("heading", { name: "Chef’s table" });
    await expect(heading.closest("[data-font]")).toHaveAttribute("data-font", "serif");
    await expect(heading.closest("[data-mode]")).toHaveAttribute("data-mode", "dark");
    await expect(
      canvas.getByRole("heading", { name: "Catering" }).closest('[data-font="serif"]'),
    ).toBeNull();
    await expect(canvas.queryByRole("button", { name: "Edit card Catering" })).toBeNull();
    await userEvent.click(button("Edit layout"));
    await userEvent.click(button("Edit card Chef’s table"));
    await tab("Customize");
    await userEvent.click(button("Use section style"));
    await userEvent.click(button("Back to Event options"));
    await expect(field("Heading")).toHaveValue("Good food, shared together.");
  },
};

export const EditorInteractions: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    const choose = (name: string) => userEvent.click(canvas.getByRole("radio", { name }));
    await click("Hide Row 2");
    await expect(canvas.getByRole("button", { name: "Delete Row 2 / Column 2" })).toBeDisabled();
    await click("Preview");
    await expect(canvas.queryByText("Private dining")).toBeNull();
    await click("Edit layout");
    await click("Show Row 2");
    await expect(canvas.getByRole("button", { name: "Delete Row 2 / Column 2" })).toBeEnabled();
    await click("Add row");
    await click("Undo");
    await expect(canvas.getByRole("button", { name: "Edit Event options" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await click("70 / 30");
    await expect(canvas.getByRole("separator", { name: "Resize columns 1 and 2" })).toHaveAttribute(
      "aria-valuenow",
      "70",
    );
    await click("Add Card");
    await expect(canvas.getByRole("button", { name: "Edit card New card" })).toBeInTheDocument();
    await click("Undo");
    await expect(canvas.queryByText("New card")).toBeNull();
    await click("Add cover");
    await choose("16:9");
    await click("Hide cover");
    await click("Show cover");
    await expect(canvas.getByRole("radio", { name: "16:9" })).toBeChecked();
    await userEvent.click(canvas.getByRole("tab", { name: "Design" }));
    await click("Font");
    await click("Font: Editorial Serif");
    await click("Theme");
    await click("Mode: dark");
    await click("Preview");
    const section = canvas.getByText("Private dining").closest("[data-font]");
    await expect(section).toHaveAttribute("data-font", "serif");
    await expect(section).toHaveAttribute("data-mode", "dark");
    await click("Edit layout");
    await click("Reset layout");
    await click("Open Studio assistant");
    await click("Apply to draft");
    await expect(canvas.getByRole("radio", { name: "32" })).toBeChecked();
    await click("Undo");
    await expect(canvas.getByRole("radio", { name: "24" })).toBeChecked();
  },
};

export const InsertContent: Story = {
  args: { editor: true },
  play: async ({ canvas, userEvent }) => {
    const button = (name: string) => canvas.getByRole("button", { name });
    const choose = (name: string) => userEvent.click(canvas.getByRole("radio", { name }));
    await userEvent.click(button("Collapse tray"));
    await userEvent.click(button("Add content"));
    await drop(button("Add Gallery"), button("Edit Header"));
    await expect(button("Edit Header")).toBeInTheDocument();
    await expect(button("Undo")).toBeDisabled();
    await drop(button("Add Text"), button("Edit Gallery"));
    await expect(button("Edit Gallery")).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("A little more")).toBeInTheDocument();
    await userEvent.click(button("Undo"));
    await expect(canvas.queryByText("A little more")).toBeNull();
    await choose("Layouts");
    await userEvent.click(button("Add Grid"));
    await expect(canvas.getByText("Lunch", { exact: true })).toBeInTheDocument();
    await userEvent.click(button("Undo"));
    await choose("Sections");
    await userEvent.click(button("Replace with Services"));
    await expect(canvas.getAllByText("Private dining", { exact: true })).toHaveLength(2);
    await userEvent.click(button("Undo"));
    await choose("Phone");
    await expect(canvas.queryByRole("separator", { name: "Resize columns 1 and 2" })).toBeNull();
    await choose("Desktop");
    await userEvent.click(button("Reset layout"));
  },
};

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Edit Event options" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("separator", { name: "Resize columns 1 and 2" })).toHaveAttribute(
      "aria-valuenow",
      "60",
    );
  },
};

export const BlankPage: Story = {
  args: { blank: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Add section" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Delete cell" })).toBeDisabled();
  },
};

export const SizeLimits: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit Header" }));
    const gallery = canvas.getByRole("button", { name: /^Gallery / });
    await expect(gallery).toBeDisabled();
    const handle = canvas.getByRole("separator", { name: "Resize rows 1 and 2" });
    handle.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    await expect(gallery).toBeEnabled();
    await userEvent.click(gallery);
    handle.focus();
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(canvas.getByText("1.5 rows · 100% wide")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Add row" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Reset layout" }));
  },
};

export const DragAndDrop: Story = {
  args: { blank: true },
  play: async ({ canvas, userEvent }) => {
    const button = (name: string | RegExp) => canvas.getByRole("button", { name });
    await drop(button(/^Services /), button("Add section"));
    await userEvent.click(button("Add column"));
    await drop(button("Edit Event options"), button("Add section"));
    await expect(button("Edit Event options")).toHaveAttribute("aria-pressed", "true");
    await drop(button(/^Gallery /), button("Add section"));
    await userEvent.click(button("Move section"));
    await userEvent.click(button("Edit Event options"));
    await expect(button("Edit Gallery")).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("Row 1 / Column 2")).toBeVisible();
    await userEvent.click(button("Undo"));
    await expect(button("Edit Event options")).toHaveAttribute("aria-pressed", "true");
  },
};

export const AddAndResize: Story = {
  args: { blank: true },
  play: async ({ canvas, userEvent }) => {
    const click = (name: string | RegExp) => userEvent.click(canvas.getByRole("button", { name }));
    await click(/^Services /);
    await click("Add column");
    await click(/^FAQ /);
    const handle = canvas.getByRole("separator", { name: "Resize columns 1 and 2" });
    handle.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(handle).toHaveAttribute("aria-valuenow", "55");
    await click("Undo");
    await expect(handle).toHaveAttribute("aria-valuenow", "50");
    await click("Redo");
    await expect(handle).toHaveAttribute("aria-valuenow", "55");
    const input = canvas.getByRole("textbox", { name: "Heading" });
    await userEvent.clear(input);
    await userEvent.type(input, "Dining questions");
    await click("Apply");
    await click("Preview");
    await expect(canvas.getByRole("heading", { name: "Dining questions" })).toBeVisible();
    await expect(canvas.getByText("Private dining", { exact: true })).toBeVisible();
    await click("Can we book a private room?");
    await expect(canvas.getByText(/contact us with your date/)).toBeVisible();
    await click("Edit layout");
  },
};

function compositionExample() {
  const { Header, Services, Gallery, FAQ, Mixed, Contact } = examples;
  const item = (kind: Item["kind"], section: PageForgeSectionDraft): Item => ({
    hidden: section === Contact,
    id: allocate(),
    kind,
    section,
  });
  const slot = (...items: Item[]): Slot => ({ id: allocate(), items });
  const page = createPage("Olive Kitchen", "blank");
  page.groups = [
    { id: allocate(), slots: [slot(item("Heading", Header))], width: 50 },
    {
      id: allocate(),
      slots: [slot(item("Services", Services)), slot(item("Gallery", Gallery), item("FAQ", FAQ))],
      width: 50,
    },
    { id: allocate(), slots: [slot(item("Mixed", Mixed), item("Contact", Contact))], width: 50 },
  ];
  const draft = toPageDraft(page);
  // The reader must follow placements even if a repository returns reversed section rows.
  return { ...draft, sections: draft.sections.toReversed() };
}
const compositionJSON = serializePage(compositionExample());

export const SharedPageReader: Story = {
  play: async ({ canvas }) => {
    const page = canvas.getByRole("main", { name: "Olive Kitchen" });
    await expect(page).toHaveTextContent(
      /Olive Kitchen.*Private dining.*At our table.*Before your visit.*In the kitchen/s,
    );
    await expect(page).not.toHaveTextContent("Come by for dinner");
  },
  render: () =>
    renderPage<ReactElement>(
      readPage(compositionJSON),
      {
        group: (group, slots) => (
          <div
            className={slots.length === 2 ? "grid gap-md lg:grid-cols-2" : undefined}
            key={group.id}
          >
            {slots}
          </div>
        ),
        legacy: () => {
          throw new Error("Expected composed section");
        },
        original: () => {
          throw new Error("Expected grouped example");
        },
        page: (document, groups) => (
          <main aria-label={document.title} className="mx-auto grid max-w-6xl gap-lg p-md">
            {groups}
          </main>
        ),
        section: (section, placement) => <SectionPreview key={placement.id} section={section} />,
        slot: (slot, items) => (
          <div className="grid min-w-0 content-start gap-md" key={slot.id}>
            {items}
          </div>
        ),
      },
      { resources: { assets: images.map((image) => image.assetId) } },
    ),
};
