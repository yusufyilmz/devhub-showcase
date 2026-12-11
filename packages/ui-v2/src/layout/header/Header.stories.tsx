import { useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { Button } from "../../actions/button";
import { Brand } from "../../navigation/brand";
import { MenuItems } from "../../navigation/menu-items";
import { Wordmark } from "../../navigation/wordmark";
import { Header } from "./Header";

const brand = <Wordmark initials="Fictional Studio" />;

const navigation = (
  <MenuItems
    aria-label="Primary"
    items={[
      { active: true, href: "#examples", label: "Examples" },
      { href: "#themes", label: "Themes" },
      { href: "#sections", label: "Sections" },
    ]}
  />
);

const actions = (
  <Button variant="outline">
    My studio
    <ArrowUpRight aria-hidden="true" />
  </Button>
);

const meta = {
  args: { actions, leading: brand, navigation },
  component: Header,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Header",
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      <Header {...args} context="public" viewport="desktop" />
      <Header
        {...args}
        context="studio"
        search={<Button variant="ghost">Search</Button>}
        viewport="desktop"
      />
      <Header {...args} context="portfolio" viewport="desktop" />
      <div className="w-80">
        <Header actions={actions} leading={brand} viewport="mobile" />
      </div>
      <div className="w-72">
        <Header actions={actions} leading={brand} viewport="compact" />
      </div>
    </div>
  ),
};

function StickyElevationExample() {
  const viewport = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  return (
    <div className="grid w-full max-w-[375px] gap-sm">
      <section
        aria-label="Sticky header preview"
        className="h-52 overflow-y-auto rounded-lg border border-border bg-background"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
        ref={viewport}
      >
        <Header
          actions={
            <Button size="sm" variant="outline">
              Sign in <ArrowUpRight aria-hidden="true" />
            </Button>
          }
          className={`sticky top-0 z-10 rounded-none transition-shadow duration-[calc(200ms*var(--motion-scale,1))] ${scrolled ? "shadow-md" : "shadow-none"}`}
          data-elevation={scrolled ? "scrolled" : "top"}
          leading={<Brand href="#sticky-preview-content" />}
          viewport="mobile"
        />
        <div className="min-h-72 space-y-sm p-md" id="sticky-preview-content">
          <h2 className="font-semibold">Preview content</h2>
          <p className="text-sm text-muted-foreground">
            Scroll the preview to see the header elevation change.
          </p>
        </div>
      </section>
      <Button
        className="w-fit"
        onClick={() => viewport.current?.scrollTo({ top: scrolled ? 0 : 100 })}
        size="sm"
        variant="outline"
      >
        {scrolled ? "Back to top" : "Simulate scroll"}
      </Button>
    </div>
  );
}

export const StickyElevation: Story = {
  play: async ({ canvas, userEvent }) => {
    const header = canvas
      .getByRole("region", { name: "Sticky header preview" })
      .querySelector("header");
    if (!header) throw new Error("Missing sticky header");
    const before = header.getBoundingClientRect();
    await userEvent.click(canvas.getByRole("button", { name: "Simulate scroll" }));
    await waitFor(() => expect(header.dataset.elevation).toBe("scrolled"));
    await expect(header.getBoundingClientRect().height).toBe(before.height);
    await expect(header.getBoundingClientRect().top).toBe(before.top);
    await userEvent.click(canvas.getByRole("button", { name: "Back to top" }));
    await waitFor(() => expect(header.dataset.elevation).toBe("top"));
  },
  render: () => <StickyElevationExample />,
};
