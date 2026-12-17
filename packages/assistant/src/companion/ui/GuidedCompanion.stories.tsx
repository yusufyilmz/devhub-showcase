import { useMemo, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";

import { companionStorage } from "@shared/runtime/storage";
import { Button } from "@shared/ui/button";

import { studioPublicGuide } from "../guides";
import { GuidedCompanion } from "./GuidedCompanion";

const meta = {
  args: {
    agent: "studio",
    autoTips: false,
    guide: studioPublicGuide,
    label: "Studio assistant",
    onOpen: fn(),
  },
  component: GuidedCompanion,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=994-20637",
    },
    layout: "fullscreen",
  },
} satisfies Meta<typeof GuidedCompanion>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Guide: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open Studio assistant" }));
    await expect(args.onOpen).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "Open feature guide" }));
    await expect(
      canvas.getByRole("button", { hidden: true, name: "Open feature guide" }),
    ).toHaveAttribute("aria-expanded", "true");
  },
};
export const Notification: Story = {
  args: {
    notice: { id: "draft", message: "Your edits are saved privately.", title: "Draft saved" },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss notification" }));
    await expect(canvas.queryByText("Draft saved")).toBeNull();
  },
};

export const NeutralHost: Story = {
  args: {
    agent: "neutral",
    guide: { features: [], id: "neutral:example", title: "Activity" },
    label: "Assistant",
    size: 84,
  },
  beforeEach: () => {
    companionStorage.writeActivity("neutral:first", { read: [], until: 0 });
  },
  play: async ({ canvas, userEvent }) => {
    const message = "Your report is ready.";
    await waitFor(() => expect(canvas.getByText(message)).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Switch account" }));
    await expect(canvas.queryByText(message)).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Open feature guide" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Snooze for one hour" })).toBeVisible(),
    );
    await expect(screen.queryByText(/Reports/)).toBeNull();
    await userEvent.keyboard("{Escape}");
  },
  render: function Host(args) {
    const [scope, setScope] = useState("first");
    const feed = useMemo(
      () => async () => ({
        events:
          scope === "first"
            ? [
                {
                  category: "reports",
                  id: "report",
                  message: "Your report is ready.",
                  occurredAt: Date.now() - 1000,
                  priority: 1,
                  title: "Reports",
                },
              ]
            : [],
        scope,
      }),
      [scope],
    );
    return (
      <div className="p-lg">
        <Button onClick={() => setScope(scope === "first" ? "second" : "first")}>
          Switch account
        </Button>
        <GuidedCompanion
          {...args}
          feed={feed}
          href={undefined}
          onOpen={args.onOpen ?? fn()}
          scope={scope}
        />
      </div>
    );
  },
};

export const JobMatches: Story = {
  args: {
    feed: async () => ({
      events: [1, 2].map((n) => ({
        action: { href: "/studio/jobs", label: "Review matches" },
        category: "jobs",
        id: `match-${n}`,
        message: "You have new job matches.",
        occurredAt: Date.now() - n * 1000,
        priority: 1,
        title: "Job Hunter",
      })),
      scope: "demo",
    }),
    scope: "demo",
    size: 84,
    zoomControls: true,
  },
  beforeEach: () => {
    companionStorage.writeActivity("demo", { read: [], until: 0 });
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2342-3917",
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByLabelText("Dismiss notification"));
    await expect(canvas.queryByText("You have new job matches.")).toBeNull();
  },
};

export const BurstDuringChat: Story = {
  ...JobMatches,
  beforeEach: () => {
    companionStorage.writeActivity("chat-burst", { read: [], until: 0 });
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() =>
      expect(canvasElement.querySelector('[data-slot="agent-companion-dot"]')).toBeVisible(),
    );
    await expect(canvas.queryByLabelText("Dismiss notification")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Close chat" }));
    await canvas.findByText("Applications close soon.");
    window.dispatchEvent(new Event("blur"));
    await waitFor(() => expect(canvas.queryByLabelText("Dismiss notification")).toBeNull());
    window.dispatchEvent(new Event("focus"));
    await canvas.findByText("Review your new match.");
    await expect(canvas.queryByText("Applications close soon.")).toBeNull();
    await userEvent.click(canvas.getByLabelText("Dismiss notification"));
    await userEvent.click(canvas.getByRole("button", { name: "Open feature guide" }));
    await expect(await screen.findAllByText(/Job match ·/)).toHaveLength(1);
    await expect(screen.queryByText(/Closing soon/)).toBeNull();
    await userEvent.keyboard("{Escape}");
  },
  render: function Chat(args) {
    const [chatOpen, setChatOpen] = useState(true);
    const feed = useMemo(() => {
      // Advance the fixture clock on redelivery without changing Storybook's own timers.
      let elapsed = 0;
      return async () => {
        const occurredAt = Date.now() - elapsed;
        elapsed = 61_000;
        const match = {
          category: "jobs",
          id: "match",
          message: "Review your new match.",
          occurredAt,
          priority: 1,
          title: "Job match",
        };
        const urgent = {
          ...match,
          expiresAt: occurredAt + 60_000,
          id: "deadline",
          message: "Applications close soon.",
          priority: 2,
          title: "Closing soon",
        };
        return { events: [match, urgent, match], scope: "chat-burst" };
      };
    }, []);
    return (
      <div className="p-lg">
        <Button onClick={() => setChatOpen(!chatOpen)}>
          {chatOpen ? "Close chat" : "Open chat"}
        </Button>
        <GuidedCompanion
          {...args}
          feed={feed}
          guide={{ ...studioPublicGuide, paused: chatOpen }}
          href={undefined}
          onOpen={() => setChatOpen(true)}
          scope="chat-burst"
        />
      </div>
    );
  },
};

export const FormFocus: Story = {
  ...JobMatches,
  decorators: [
    (Story) => (
      <div className="grid gap-md p-lg">
        <form className="flex gap-sm" onSubmit={(event) => event.preventDefault()}>
          <input aria-label="Site name" />
          <button type="submit">Create site</button>
        </form>
        <a href="#home">Home</a>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const matches = "You have new job matches.";
    await canvas.findByText(matches);
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Create site" })).toHaveFocus();
    await expect(canvas.queryByText(matches)).toBeNull();
    await userEvent.tab();
    await canvas.findByText(matches);
  },
};

export const BuilderActivity: Story = {
  ...JobMatches,
  args: { ...JobMatches.args, guide: { ...studioPublicGuide, paused: true } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() =>
      expect(canvasElement.querySelector('[data-slot="agent-companion-dot"]')).toBeVisible(),
    );
    await expect(canvas.queryByText("You have new job matches.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Open feature guide" }));
    await expect(await screen.findAllByRole("link", { name: "Review matches" })).toHaveLength(2);
    await userEvent.keyboard("{Escape}");
  },
};

export const RetryAndHistory: Story = {
  ...JobMatches,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open feature guide" }));
    await userEvent.click(await screen.findByRole("button", { name: "Try again" }));
    const more = await screen.findByRole("button", { name: "Show older activity" });
    await expect(screen.queryByText(/Earlier match/)).toBeNull();
    await userEvent.click(more);
    await expect(await screen.findByText(/Earlier match/)).toBeVisible();
    await expect(screen.getAllByText(/New match ·/)).toHaveLength(1);
    await userEvent.keyboard("{Escape}");
  },
  render: function Activity(args) {
    const feed = useMemo(() => {
      let offline = true;
      return async (_signal: AbortSignal, cursor?: string) => {
        if (offline) {
          offline = false;
          throw new Error("Offline fixture");
        }
        const now = Date.now();
        const match = {
          category: "jobs",
          id: "new",
          message: "A job matches your search.",
          occurredAt: now - 1000,
          priority: 1,
          title: "New match",
        };
        const older = { ...match, id: "old", occurredAt: now - 60000, title: "Earlier match" };
        return {
          cursor: cursor ? undefined : "next",
          events: cursor ? [older, match] : [match, match, { ...older, expiresAt: now - 1 }],
          scope: "demo",
        };
      };
    }, []);
    return <GuidedCompanion {...args} feed={feed} href={undefined} onOpen={args.onOpen ?? fn()} />;
  },
};
