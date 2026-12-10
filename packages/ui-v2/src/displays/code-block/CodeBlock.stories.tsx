import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlock } from "./CodeBlock";

const meta = {
  args: { children: "pnpm check\npnpm test" },
  component: CodeBlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Displays/CodeBlock",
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
