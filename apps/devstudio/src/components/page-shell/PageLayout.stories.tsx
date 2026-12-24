import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@mystudio/ui/button";
import { Typography } from "@mystudio/ui/typography";

import { PageLayout } from "./PageLayout";

const meta = {
  component: PageLayout,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "App/Page Shell/Page Layout",
} satisfies Meta<typeof PageLayout>;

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
    <PageLayout {...args}>
      <main className="min-h-screen p-8">
        <Typography variant="h3">Document shell</Typography>
        <Typography className="mt-2" color="muted" variant="body2">
          Theme, accent, and notification providers used by the app root layout.
        </Typography>
      </main>
    </PageLayout>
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
        <PageLayout
          appearance={{ accent: "violet", defaultTheme: "light" }}
          documentLanguage="en"
          embed
          portfolioTheme="paper"
        >
          <p>Paper preview</p>
        </PageLayout>
      )}
    </div>
  );
}

export const EmbeddedLifecycle: Story = { ...Studio, render: () => <EmbeddedPreview /> };
