import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn } from "storybook/test";

import { CodeBlock } from "./CodeBlock";

const meta = {
  args: { children: "pnpm check\npnpm test" },
  component: CodeBlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Code Block",
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongLines: Story = {
  args: {
    children:
      'import { CodeBlock } from "@shared/ui-v2/code-block";\n\nexport function Example() {\n  return <CodeBlock>{"a line that is long enough to scroll sideways in a narrow column"}</CodeBlock>;\n}',
  },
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
