import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

const meta = {
  args: {
    align: "center",
    description: "Choose how content appears in your workspace.",
    side: "bottom",
    title: "Reading view",
  },
  component: PopoverContent,
  decorators: [
    (Story, context) =>
      context.name === "Sides" || context.parameters.variantGallery ? (
        <Story />
      ) : (
        <Popover defaultOpen={context.name === "Default"}>
          <PopoverTrigger asChild>
            <Button variant="outline">View options</Button>
          </PopoverTrigger>
          <Story />
        </Popover>
      ),
  ],
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Overlays/Popover",
} satisfies Meta<typeof PopoverContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Button size="sm" variant="ghost">
        Compact
      </Button>
    ),
  },
  play: async () => {
    const panel = await within(document.body).findByRole("dialog", { name: "Reading view" });
    await expect(getComputedStyle(panel).boxShadow).toContain("0px 5px 10px");
  },
};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-2 place-items-center gap-lg p-xl">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover defaultOpen key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline">{side}</Button>
          </PopoverTrigger>
          <PopoverContent description="Choose how content appears." side={side} title={side} />
        </Popover>
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  args: {
    "aria-label": "Reading preferences",
    children: (
      <Button size="sm" variant="ghost">
        Compact
      </Button>
    ),
    collisionPadding: 12,
    title: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "View options" }));
    const panel = await within(document.body).findByRole("dialog", { name: "Reading preferences" });
    await waitFor(() => expect(panel).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull());
  },
};

export const Open: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View options" }));
    await waitFor(async () =>
      expect(await within(document.body).findByText("Reading view")).toBeVisible(),
    );
  },
};

const appearanceCases = [
  { alpha: 0, gap: "8px", padding: "12px", shadow: "none", spacing: "compact" },
  { alpha: 0.12, gap: "12px", padding: "16px", shadow: "soft", spacing: "comfortable" },
  { alpha: 0.24, gap: "16px", padding: "20px", shadow: "medium", spacing: "spacious" },
  { alpha: 0.36, gap: "12px", padding: "16px", shadow: "strong", spacing: "comfortable" },
] as const;

export const Appearance: Story = {
  parameters: { variantGallery: true },
  play: async ({ canvas, userEvent }) => {
    const portal = within(document.body);
    for (const { shadow, spacing, padding, gap, alpha } of appearanceCases) {
      await userEvent.click(canvas.getByRole("button", { name: `${spacing}, ${shadow} shadow` }));
      const panel = await portal.findByRole("dialog", { name: "Reading view" });
      const style = getComputedStyle(panel);
      await expect(style.padding).toBe(padding);
      await expect(style.gap).toBe(gap);
      const dark =
        panel.closest('[data-mode="dark"], [data-mode="light"]')?.getAttribute("data-mode") ===
        "dark";
      const opacity = dark ? Math.min(1, (alpha * 0.5) / 0.12) : alpha;
      const elevation = style.boxShadow.match(/color\(srgb ([^)]*)\) 0px 5px 10px 0px/);
      await expect(elevation).not.toBeNull();
      await expect(Number(elevation?.[1]?.split(" / ")[1] ?? 1)).toBeCloseTo(opacity);
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    }

    await userEvent.click(canvas.getByRole("button", { name: "Override inline spacing" }));
    const panel = await portal.findByRole("dialog", { name: "Reading view" });
    const style = getComputedStyle(panel);
    await expect(style.padding).toBe("20px 0px");
    await expect(style.gap).toBe("16px 0px");
    await expect(style.boxShadow).not.toContain("0px 5px 10px");
  },
  render: () => (
    <div className="flex flex-wrap gap-md">
      {appearanceCases.map(({ shadow, spacing }) => (
        <ThemeScopeProvider appearance={{ shadow, spacing }} key={shadow}>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">{`${spacing}, ${shadow} shadow`}</Button>
            </PopoverTrigger>
            <PopoverContent description="Choose how content appears." title="Reading view" />
          </Popover>
        </ThemeScopeProvider>
      ))}
      <ThemeScopeProvider appearance={{ spacing: "spacious" }}>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Override inline spacing</Button>
          </PopoverTrigger>
          <PopoverContent
            className="gap-x-0 px-0 shadow-none"
            description="Choose how content appears."
            title="Reading view"
          />
        </Popover>
      </ThemeScopeProvider>
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Top", "top", "center"],
          ["Right", "right", "center"],
          ["Bottom", "bottom", "center"],
          ["Left", "left", "center"],
          ["Start aligned", "bottom", "start"],
          ["End aligned", "bottom", "end"],
        ] as const
      ).map(([label, side, align]) => [
        label,
        <Popover key={label}>
          <PopoverTrigger asChild>
            <Button variant="outline">{`View options · ${label}`}</Button>
          </PopoverTrigger>
          <PopoverContent {...args} align={align} side={side}>
            <Button size="sm" variant="ghost">
              Compact
            </Button>
          </PopoverContent>
        </Popover>,
      ])}
    />
  ),
};
