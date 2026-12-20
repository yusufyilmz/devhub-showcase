import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Code } from "./Code";
import type { CodeBlockProps } from "./CodeBlock";
import { CodeBlock } from "./CodeBlock";

const codeStory = {
  args: { children: "pnpm check" },
  argTypes: {
    size: {
      control: "select",
      if: { arg: "type", neq: "inline" },
      options: ["default", "sm", "lg"],
    },
    type: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "destructive",
        "success",
        "warning",
        "info",
        "inline",
      ],
    },
  },
  parameters: { layout: "centered" },
} satisfies Meta<typeof Code>;

const meta = {
  component: Code,
  subcomponents: { CodeBlock },
  tags: ["autodocs"],
  title: "UI/Displays/Code",
} satisfies Meta<typeof Code>;

export default meta;

type CodeStory = StoryObj<typeof codeStory & { component: typeof Code }>;

export const Default: CodeStory = {
  ...codeStory,
};

export const Inline: CodeStory = {
  ...codeStory,
  args: { ...codeStory.args, children: "@mydevstudio/ui", type: "inline" },
  render: (args) => (
    <p className="max-w-md text-sm text-foreground">
      Import the component from <Code {...args} /> and pass its props.
    </p>
  ),
};

export const Types: CodeStory = {
  ...codeStory,
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      {(
        ["default", "primary", "secondary", "destructive", "success", "warning", "info"] as const
      ).map((type) => (
        <Code key={type} type={type}>
          pnpm check
        </Code>
      ))}
    </div>
  ),
};

export const Sizes: CodeStory = {
  ...codeStory,
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      <Code size="sm">pnpm check</Code>
      <Code>pnpm check</Code>
      <Code size="lg">pnpm check</Code>
    </div>
  ),
};

export const InSentence: CodeStory = {
  ...codeStory,
  render: () => (
    <p className="max-w-md text-sm text-foreground">
      Import the component from <Code type="inline">@mydevstudio/ui/button</Code> and pass its
      props.
    </p>
  ),
};

export const AllVariants: CodeStory = {
  ...codeStory,
  parameters: { ...codeStory.parameters, layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...(
          [
            ["Default", "default"],
            ["Primary", "primary"],
            ["Secondary", "secondary"],
            ["Destructive", "destructive"],
            ["Success", "success"],
            ["Warning", "warning"],
            ["Info", "info"],
          ] as const
        ).map(
          ([label, type]) =>
            [
              label,
              <Code key={type} type={type}>
                pnpm check
              </Code>,
            ] as const,
        ),
        [
          "Small",
          <Code key="small" size="sm">
            pnpm check
          </Code>,
        ],
        [
          "Large",
          <Code key="large" size="lg">
            pnpm check
          </Code>,
        ],
        [
          "Inline",
          <p className="text-sm text-foreground" key="inline">
            Import from <Code type="inline">@mydevstudio/ui</Code>.
          </p>,
        ],
      ]}
    />
  ),
};

const codeBlockStory = {
  args: { children: "pnpm check\npnpm test" },
  parameters: { layout: "padded" },
  render: (args) => <CodeBlock {...args} />,
} satisfies Meta<typeof CodeBlock>;

type CodeBlockStory = StoryObj<typeof codeBlockStory & { component: typeof CodeBlock }>;

export const CodeBlockDefault: CodeBlockStory = {
  ...codeBlockStory,
  play: async ({ canvasElement }) => {
    const block = canvasElement.querySelector("pre");
    if (!block) throw new Error("Missing code sample");
    await expect(getComputedStyle(block).lineHeight).toBe("18px");
  },
};

const longLines =
  'import { CodeBlock } from "@mydevstudio/ui/code-block";\n\nexport function Example() {\n  return <CodeBlock>{"a line that is long enough to scroll sideways in a narrow column"}</CodeBlock>;\n}';

export const CodeBlockLongLines: CodeBlockStory = {
  ...codeBlockStory,
  args: { ...codeBlockStory.args, "aria-label": "Example component", children: longLines },
  decorators: [(Story) => <div className="max-w-sm">{<Story />}</div>],
  play: async ({ canvas, userEvent }) => {
    const region = canvas.getByRole("region", { name: "Example component" });
    await userEvent.tab();
    await expect(region.querySelector("pre")).toHaveFocus();
  },
};

export const CodeBlockCopyCode: CodeBlockStory = {
  ...codeBlockStory,
  args: { ...codeBlockStory.args, copyable: true },
  decorators: [
    (Story) => (
      <div className="max-w-96">
        <Story />
      </div>
    ),
  ],
};

export const CodeBlockCopied: CodeBlockStory = {
  ...codeBlockStory,
  ...CodeBlockCopyCode,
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

export const CodeBlockAllVariants: CodeBlockStory = {
  ...codeBlockStory,
  render: (args) => <CodeBlockVariants {...args} />,
};
