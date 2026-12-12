import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn } from "storybook/test";

import { CodeBlock, type CodeBlockProps } from "./CodeBlock";

const meta = {
  args: { children: "pnpm check\npnpm test" },
  component: CodeBlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Code Block",
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const block = canvasElement.querySelector("pre");
    if (!block) throw new Error("Missing code sample");
    await expect(getComputedStyle(block).lineHeight).toBe("18px");
  },
};

const longLines =
  'import { CodeBlock } from "@shared/ui/code-block";\n\nexport function Example() {\n  return <CodeBlock>{"a line that is long enough to scroll sideways in a narrow column"}</CodeBlock>;\n}';

export const LongLines: Story = {
  args: { children: longLines },
  decorators: [(Story) => <div className="max-w-sm">{<Story />}</div>],
};

export const CopyCode: Story = {
  args: { copyable: true },
  decorators: [
    (Story) => (
      <div className="max-w-96">
        <Story />
      </div>
    ),
  ],
};

export const Copied: Story = {
  ...CopyCode,
  play: async ({ args, canvas, userEvent }) => {
    const write = spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    try {
      await userEvent.click(canvas.getByRole("button", { name: "Copy code" }));
      await expect(write).toHaveBeenCalledWith(args.children);
      await expect(canvas.getByRole("status")).toHaveTextContent("Copied");
    } finally {
      write.mockRestore();
    }
  },
};

function CodeBlockVariants(args: CodeBlockProps) {
  const [variant, setVariant] = useState("default");
  return (
    <div className="grid w-full max-w-2xl gap-md">
      <label className="flex flex-wrap items-center gap-sm text-sm text-foreground">
        Code block variant
        <select
          className="rounded-md border border-border bg-background px-s py-xs text-foreground"
          onChange={(event) => setVariant(event.currentTarget.value)}
          value={variant}
        >
          <option value="default">Default</option>
          <option value="copy">With copy action</option>
          <option value="scroll">Horizontally scrollable</option>
        </select>
      </label>
      <CodeBlock
        {...args}
        className={variant === "scroll" ? "max-w-sm" : args.className}
        copyable={variant === "copy"}
      >
        {variant === "scroll" ? longLines : args.children}
      </CodeBlock>
    </div>
  );
}

export const AllVariants: Story = {
  render: (args) => <CodeBlockVariants {...args} />,
};
