import { type ReactNode, useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import { LayoutPicker, type LayoutPickerProps } from "./LayoutPicker";

/** A tiny browser window with the layout drawn inside, like the Figma thumbnails. */
function Window({ children }: { children: ReactNode }) {
  return (
    <span className="grid overflow-hidden rounded-md border border-border bg-muted">
      <span className="flex gap-0.5 border-b border-border px-1.5 py-1">
        {[0, 1, 2].map((dot) => (
          <span className="size-1 rounded-full bg-primary" key={dot} />
        ))}
      </span>
      <span className="grid h-12 content-center gap-1 px-2">{children}</span>
    </span>
  );
}
const bar = "h-1 rounded-full bg-muted-foreground/70";
const options = [
  {
    description: "Stacked sections",
    id: "flow",
    label: "Flow",
    preview: (
      <Window>
        <span className="h-3 rounded-sm bg-primary" />
        <span className={bar} />
        <span className={`${bar} w-2/3`} />
      </Window>
    ),
  },
  {
    description: "Main and aside",
    id: "split-scroll",
    label: "Split Scroll",
    preview: (
      <Window>
        <span className="grid grid-cols-[3fr_2fr] gap-1.5">
          <span className="h-6 rounded-sm bg-muted-foreground/60" />
          <span className="h-6 rounded-sm bg-primary" />
        </span>
      </Window>
    ),
  },
  {
    description: "Full-width cover",
    id: "cover",
    label: "Cover",
    preview: (
      <Window>
        <span className="h-6 rounded-sm bg-primary" />
        <span className={`${bar} w-2/3`} />
      </Window>
    ),
  },
  {
    description: "Visual grid",
    id: "gallery",
    label: "Gallery",
    preview: (
      <Window>
        <span className="grid grid-cols-[3fr_2fr] gap-1">
          <span className="h-2.5 rounded-sm bg-primary" />
          <span className="h-2.5 rounded-sm bg-muted-foreground/60" />
          <span className="h-2.5 rounded-sm bg-muted-foreground/60" />
          <span className="h-2.5 rounded-sm bg-primary" />
        </span>
      </Window>
    ),
  },
];
const meta = {
  args: { options, title: "Page layout", value: "flow" },
  component: LayoutPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-24476",
    },
  },
  title: "UI/Editors/Layout Picker",
} satisfies Meta<typeof LayoutPicker>;
export default meta;
type Story = StoryObj<typeof meta>;
function Example({
  viewport,
  initial = "flow",
}: {
  viewport?: LayoutPickerProps["viewport"];
  initial?: string;
}) {
  const [selected, setSelected] = useState(initial);
  return (
    <LayoutPicker
      onValueChange={setSelected}
      options={options}
      title="Page layout"
      value={selected}
      viewport={viewport}
    />
  );
}
export const Choose: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group")).toHaveClass("shadow-sm");
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Flow" })).toHaveFocus();
    await userEvent.click(canvas.getByText("Split Scroll"));
    await expect(canvas.getByRole("radio", { name: "Split Scroll" })).toBeChecked();
  },
  render: () => <Example />,
};
export const Compact: Story = {
  render: () => (
    <div className="max-w-[343px]">
      <Example initial="flow" viewport="compact" />
    </div>
  ),
};
export const ConfirmMove: Story = {
  play: async ({ canvas, userEvent }) => {
    const split = canvas.getByRole("radio", { name: "Split Scroll" });
    const flow = canvas.getByRole("radio", { name: "Flow" });
    await userEvent.click(canvas.getByText("Flow"));
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "1 section will move from Aside to Main.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await expect(split).toBeChecked();
    await expect(split).toHaveFocus();
    await userEvent.click(canvas.getByText("Flow"));
    await userEvent.click(canvas.getByRole("button", { name: "Move and switch" }));
    await expect(flow).toBeChecked();
    await expect(flow).toHaveFocus();
    await expect(canvas.queryByRole("status")).toBeNull();
  },
  render: function Relocation() {
    const [layout, setLayout] = useState("split-scroll");
    const [pending, setPending] = useState<string>();
    const root = useRef<HTMLFieldSetElement>(null);

    function finish(next: string) {
      setLayout(next);
      setPending(undefined);
      const inputs = root.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]');
      Array.from(inputs ?? [])
        .find((input) => input.value === next)
        ?.focus();
    }

    return (
      <LayoutPicker
        confirmationActions={
          pending && (
            <>
              <Button onClick={() => finish(pending)} size="sm">
                Move and switch
              </Button>
              <Button onClick={() => finish(layout)} size="sm" variant="outline">
                Cancel
              </Button>
            </>
          )
        }
        onValueChange={(next) => {
          if (layout === "split-scroll" && next !== layout) setPending(next);
          else finish(next);
        }}
        options={options}
        ref={root}
        relocationNotice={pending ? "1 section will move from Aside to Main." : undefined}
        title="Page layout"
        value={pending ?? layout}
        viewport="compact"
      />
    );
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Choose, Compact, default: meta }} />,
};
