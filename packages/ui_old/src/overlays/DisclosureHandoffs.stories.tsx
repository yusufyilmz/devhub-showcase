import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info } from "lucide-react";
import { expect, fn, waitFor, within } from "storybook/test";

import { Button } from "../actions/button";
import { SegmentedControl } from "../actions/segmented-control/SegmentedControl";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../cards/hover-card/HoverCard";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../core/accordion";
import { CollapsiblePanel } from "../core/collapsible";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "../core/command";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../core/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "../core/tooltip";

const meta = { title: "UI Old/Overlays/Disclosure Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const AccordionStates: Story = {
  play: async ({ canvas, userEvent }) => {
    const collapsed = canvas.getByRole("button", { name: "How do I share a draft?" });
    collapsed.focus();
    await userEvent.keyboard("{Enter}");
    await expect(collapsed).toHaveAttribute("aria-expanded", "true");
  },
  render: () => (
    <Accordion className="w-[364px] max-w-full" collapsible defaultValue="approved" type="single">
      <AccordionItem value="approved">
        <AccordionTrigger>What can visitors see?</AccordionTrigger>
        <AccordionContent>Visitors see the published version of this page.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="collapsed">
        <AccordionTrigger>How do I share a draft?</AccordionTrigger>
        <AccordionContent>Use the private preview link.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const CollapsibleStates: Story = {
  play: async ({ canvas, userEvent }) => {
    const collapsed = canvas.getByRole("button", { name: "Advanced settings" });
    collapsed.focus();
    await userEvent.keyboard(" ");
    await expect(collapsed).toHaveAttribute("aria-expanded", "true");
  },
  render: () => (
    <div className="grid w-[240px] max-w-full gap-sm">
      <CollapsiblePanel label="Advanced settings">
        Change additional page settings.
      </CollapsiblePanel>
      <CollapsiblePanel defaultOpen label="Open panel">
        Control what appears when this page is shared.
      </CollapsiblePanel>
    </div>
  ),
};

function CommandItems() {
  return (
    <>
      <CommandInput placeholder="Search commands" />
      <CommandList>
        <CommandEmpty>No commands found.</CommandEmpty>
        <CommandItem>Open settings</CommandItem>
        <CommandItem disabled>Export draft</CommandItem>
        <CommandItem>View revisions</CommandItem>
      </CommandList>
    </>
  );
}

export const CommandInline: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox");
    await userEvent.type(input, "unmatched term");
    await expect(canvas.getByText("No commands found.")).toBeVisible();
    await userEvent.clear(input);
    await userEvent.type(input, "settings");
    await expect(canvas.getByRole("option", { name: "Open settings" })).toBeVisible();
  },
  render: () => (
    <Command className="w-[364px] max-w-full border" label="Commands">
      <CommandItems />
    </Command>
  ),
};
export const CommandModal: Story = {
  play: async ({ canvasElement }) => {
    const modal = within(canvasElement.ownerDocument.body).getByRole("dialog", {
      name: "Workspace commands",
    });
    await expect(modal).toHaveAccessibleDescription("Search the workspace actions.");
  },
  render: () => (
    <CommandDialog
      className="w-[364px] max-w-full"
      defaultOpen
      description="Search the workspace actions."
      title="Workspace commands"
    >
      <CommandItems />
    </CommandDialog>
  ),
};

function hoverExample(side: "top" | "bottom", width: number, open = true): Story {
  return {
    render: () => (
      <div className="grid min-h-[360px] place-items-center">
        <HoverCard open={open}>
          <HoverCardTrigger asChild>
            <a className="underline" href="#portfolio">
              Alex Rivera
            </a>
          </HoverCardTrigger>
          <HoverCardContent className="max-w-[calc(100vw-32px)]" side={side} style={{ width }}>
            <p className="font-semibold">Alex Rivera</p>
            <p className="text-sm text-muted-foreground">Designer and developer.</p>
          </HoverCardContent>
        </HoverCard>
      </div>
    ),
  };
}
export const HoverClosed: Story = hoverExample("top", 256, false);
export const HoverTop: Story = hoverExample("top", 256);
export const HoverBottom: Story = hoverExample("bottom", 256);
export const HoverWide: Story = hoverExample("top", 384);

export const Hint: Story = {
  render: () => (
    <div className="grid min-h-[240px] place-items-center">
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button aria-label="About sharing" size="icon" variant="outline">
            <Info aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent className="w-[150px] text-center" side="top" sideOffset={6}>
          Share a private preview.
        </TooltipContent>
      </Tooltip>
    </div>
  ),
};

export const InteractiveHint: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.tab();
    const trigger = canvas.getByRole("button", { name: "About sharing" });
    await expect(trigger).toHaveFocus();
    await waitFor(() =>
      expect(body.getByRole("tooltip")).toHaveTextContent("Share a private preview."),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("tooltip")).not.toBeInTheDocument());
  },
  render: () => (
    <div className="grid min-h-[240px] place-items-center">
      <Tooltip title="Share a private preview.">
        <Button aria-label="About sharing" size="icon" variant="outline">
          <Info aria-hidden="true" />
        </Button>
      </Tooltip>
    </div>
  ),
};

export const SharePopover: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Share" });
    await userEvent.click(trigger);
    const dialog = within(canvasElement.ownerDocument.body).getByRole("dialog");
    await expect(within(dialog).getByRole("button", { name: "Copy preview link" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="w-[110px]" type="button" variant="outline">
          Share
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[288px]" sideOffset={4}>
        <PopoverHeader>
          <PopoverTitle>Share a draft</PopoverTitle>
          <PopoverDescription>Only people with the preview link can open it.</PopoverDescription>
        </PopoverHeader>
        <Button type="button" variant="outline">
          Copy preview link
        </Button>
      </PopoverContent>
    </Popover>
  ),
};

const filters = [
  { label: "All", value: "all" },
  { label: "Drafts", value: "drafts" },
  { label: "Published", value: "published" },
];
export const DocumentFilters: Story = {
  play: async ({ canvas, userEvent }) => {
    const group = within(canvas.getByRole("region", { name: "Initially All" }));
    const published = group.getByRole("button", { name: "Published" });
    published.focus();
    await userEvent.keyboard("{Enter}");
    await expect(published).toHaveAttribute("aria-pressed", "true");
  },
  render: () => (
    <div className="grid gap-sm">
      {filters.map(({ value, label }) => (
        <section aria-label={`Initially ${label}`} className="w-[195px]" key={value}>
          <SegmentedControl buttons={filters} defaultSelected={value} onToggle={fn()} />
        </section>
      ))}
    </div>
  ),
};
