import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@mystudio/ui/button";
import { Typography } from "@mystudio/ui/typography";

import { AppLayout } from "./AppLayout";

const meta = {
  component: AppLayout,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "App/Page Shell/App Layout",
} satisfies Meta<typeof AppLayout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Studio: Story = {
  args: {
    appearance: { accent: "cyan", defaultTheme: "light" },
    children: null,
    documentLanguage: "en",
    embed: true,
    portfolioTheme: "studio",
  },
  render: (args) => (
    <AppLayout {...args}>
      <div className="min-h-screen p-8">
        <Typography variant="h3">Document shell</Typography>
        <Typography className="mt-2" color="muted" variant="body2">
          Theme, accent, and notification providers used by the app root layout.
        </Typography>
      </div>
    </AppLayout>
  ),
};

export const PaperDark: Story = {
  args: {
    ...Studio.args,
    appearance: { accent: "violet", defaultTheme: "dark" },
    defaultMode: "dark",
    portfolioTheme: "paper",
  },
  render: Studio.render,
};

export const LightPaper: Story = {
  args: {
    ...PaperDark.args,
    appearance: { accent: "emerald", defaultTheme: "light" },
    defaultMode: "light",
  },
  render: Studio.render,
};

function EmbeddedPreview() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="grid justify-items-start gap-sm p-md">
      <Button
        aria-expanded={visible}
        onClick={() => setVisible(!visible)}
        type="button"
        variant="outline"
      >
        Toggle embedded preview
      </Button>
      {visible && (
        <AppLayout
          appearance={{ accent: "violet", defaultTheme: "light" }}
          documentLanguage="en"
          embed
          portfolioTheme="paper"
        >
          <p>Paper preview</p>
        </AppLayout>
      )}
    </div>
  );
}

export const EmbeddedLifecycle: Story = { ...Studio, render: () => <EmbeddedPreview /> };
