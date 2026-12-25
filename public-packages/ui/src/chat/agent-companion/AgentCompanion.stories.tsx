import type { ReactNode } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import type { AgentAvatarActivity } from "../agent-avatar";
import { AgentNotice } from "../agent-notice";
import { AgentCompanion } from "./AgentCompanion";

const meta = {
  args: { agent: "studio", onOpen: fn(), placement: "inline", size: 84 },
  argTypes: {
    activity: {
      control: "select",
      options: ["idle", "listening", "thinking", "writing", "happy", "error"],
    },
    placement: { control: "select", options: ["floating", "inline", "composer"] },
  },
  component: AgentCompanion,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Agent Companion",
} satisfies Meta<typeof AgentCompanion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {
  args: { agent: "neutral" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open Assistant" }));
    await expect(args.onOpen).toHaveBeenCalledOnce();
  },
};

const activities: AgentAvatarActivity[] = [
  "idle",
  "listening",
  "thinking",
  "writing",
  "happy",
  "error",
];

const tip = (
  <AgentNotice
    actionLabel="Open chat"
    message="Want a hand with the opening line of your profile?"
    onDismiss={fn()}
    title="Polish your summary"
    type="tip"
  />
);

/** A phone-sized scenario screen like the Figma interaction review, with the robot bottom right. */
function Screen({
  children,
  companion,
  kicker,
  title,
}: {
  children?: ReactNode;
  companion: ReactNode;
  kicker: string;
  title: string;
}) {
  return (
    <div className="flex min-h-[520px] w-[320px] flex-col rounded-xl border border-border bg-background p-4 text-foreground">
      <div className="border-b border-border pb-3">
        <p className="text-sm font-semibold">Mystudio</p>
        <p className="text-xs text-muted-foreground">{kicker}</p>
      </div>
      <h2 className="mt-4 text-xl font-semibold">{title}</h2>
      <div className="mt-3 grid gap-3">{children}</div>
      <div className="mt-auto flex justify-end pt-24">{companion}</div>
    </div>
  );
}

function Draft() {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <p className="text-xs text-muted-foreground">Profile draft</p>
      <p className="text-base font-semibold">Frontend engineer</p>
      <p className="text-sm text-muted-foreground">
        I build accessible tools for creators and small teams.
      </p>
    </div>
  );
}

/** At rest: the robot floats and waves. Hover or focus it to see its name. */
export const Default: Story = {
  args: { size: 60 },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open Studio assistant" }));
    await expect(args.onOpen).toHaveBeenCalledTimes(1);
  },
};

/** A feature tip as a speech bubble pointing at the robot, with the unread dot. */
export const FeatureTip: Story = {
  args: { notice: tip },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="agent-notice"]')).toHaveClass(
      "shadow-md",
    );
  },
  render: (args) => (
    <div className="flex justify-end pt-48">
      <AgentCompanion {...args} />
    </div>
  ),
};

/** The six reactions, as on the Figma "Six reactions" board. */
export const SixReactions: Story = {
  render: (args) => (
    <div className="grid w-fit grid-cols-2 gap-3 sm:grid-cols-3">
      {activities.map((activity) => (
        <div
          className="grid justify-items-center gap-2 rounded-lg border border-border bg-card p-4"
          key={activity}
        >
          <AgentCompanion {...args} activity={activity} />
          <span className="text-xs capitalize text-muted-foreground">{activity}</span>
        </div>
      ))}
    </div>
  ),
};

/** Studio scenarios from the interaction review: at rest, tip, thinking, writing and interrupted. */
export const Scenarios: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="flex flex-wrap gap-4 p-4">
      <Screen
        companion={<AgentCompanion {...args} size={60} />}
        kicker="Profile editor"
        title="Professional summary"
      >
        <Draft />
      </Screen>
      <Screen
        companion={<AgentCompanion {...args} notice={tip} size={60} />}
        kicker="Profile editor"
        title="Professional summary"
      >
        <Draft />
      </Screen>
      <Screen
        companion={<AgentCompanion {...args} activity="thinking" size={60} />}
        kicker="Private workspace"
        title="Studio chat"
      >
        <p className="text-sm text-muted-foreground">Reading your draft…</p>
      </Screen>
      <Screen
        companion={<AgentCompanion {...args} activity="writing" size={60} />}
        kicker="Private workspace"
        title="Studio chat"
      >
        <p className="text-sm text-muted-foreground">
          I build accessible web tools that help creators…
        </p>
      </Screen>
      <Screen
        companion={<AgentCompanion {...args} activity="error" size={60} />}
        kicker="Private workspace"
        title="Studio chat"
      >
        <p className="text-sm">Your draft is safe. Try sending your question again.</p>
      </Screen>
    </div>
  ),
};

/** Sizes, sides and tips on or off, as on the Figma "Access and editing" board. */
export const AccessAndEditing: Story = {
  render: (args) => (
    <div className="grid w-fit grid-cols-2 gap-4 lg:grid-cols-4">
      {([60, 84] as const).flatMap((size) =>
        (["right", "left"] as const).flatMap((side) =>
          ([true, false] as const).map((tips) => (
            <div
              className="flex min-h-[300px] w-[220px] flex-col rounded-lg border border-border bg-card p-3"
              key={`${size}-${side}-${tips}`}
            >
              <span className="text-xs text-muted-foreground">{`${size} px · ${side} · tips ${tips ? "on" : "off"}`}</span>
              <div
                className={
                  side === "left" ? "mt-auto flex justify-start" : "mt-auto flex justify-end"
                }
              >
                <AgentCompanion
                  {...args}
                  defaultSide={side}
                  notice={
                    tips ? (
                      <AgentNotice
                        message="Pick a colour and font in one place."
                        title="Theme customizer"
                        type="tip"
                      />
                    ) : undefined
                  }
                  size={size}
                />
              </div>
            </div>
          )),
        ),
      )}
    </div>
  ),
};

/** Light, Dark and the Cyan palette, as on the Chat theme review. */
export const Themes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      {(
        [
          ["light", undefined, "Light"],
          ["dark", undefined, "Dark"],
          ["light", "cyan", "Cyan"],
        ] as const
      ).map(([mode, brand, label]) => (
        <ThemeScopeProvider
          brand={brand}
          className="grid min-h-[320px] w-[320px] content-between justify-items-end rounded-lg border border-border bg-background p-4"
          key={label}
          mode={mode}
        >
          <span className="justify-self-start text-xs text-muted-foreground">{label}</span>
          <AgentCompanion {...args} notice={tip} />
        </ThemeScopeProvider>
      ))}
    </div>
  ),
};

/** Beside a composer the robot is a still picture of what the assistant is doing. */
export const Composer: Story = {
  args: { activity: "writing", placement: "composer" },
};

/** The real floating companion: drag it, dock it to the other side or resize it. */
export const Floating: Story = {
  args: { notice: tip, placement: "floating", size: undefined },
  parameters: { layout: "fullscreen" },
  play: async ({ canvas, userEvent }) => {
    // The side is saved per visitor, so start from whichever side the companion is on.
    const dock = canvas.getByRole("button", { name: /^Move companion to the / });
    const root = dock.closest('[data-slot="agent-companion"]');
    const before = root?.getAttribute("data-side");
    await userEvent.click(dock);
    await expect(root).toHaveAttribute("data-side", before === "left" ? "right" : "left");
  },
  render: (args) => (
    <div className="min-h-[640px] bg-background p-6">
      <p className="text-sm text-muted-foreground">
        Drag the robot, use the arrows to dock it, or the resize handle to change its size.
      </p>
      <AgentCompanion {...args} />
    </div>
  ),
};

export const PortfolioLink: Story = {
  args: { agent: "portfolio", href: "/alex/chat", onOpen: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Portfolio assistant" })).toHaveAttribute(
      "href",
      "/alex/chat",
    );
  },
};

export const CompactDock: Story = {
  args: { placement: "floating", size: undefined, zoomControls: true },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=4390-5924",
    },
    layout: "fullscreen",
  },
  play: async ({ canvas, userEvent }) => {
    const launcher = canvas.getByRole("button", { name: "Open Studio assistant" });
    await expect(launcher).toHaveStyle({ height: "60px", width: "60px" });
    await userEvent.click(canvas.getByRole("button", { name: "Zoom in" }));
    await expect(launcher).toHaveStyle({ width: "76px" });
    await userEvent.click(canvas.getByRole("button", { name: "Zoom out" }));
    await expect(launcher).toHaveStyle({ width: "60px" });
  },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        AccessAndEditing,
        CompactDock,
        Composer,
        Default,
        default: meta,
        FeatureTip,
        Floating,
        Neutral,
        PortfolioLink,
        Scenarios,
        SixReactions,
        Themes,
      }}
      wide
    />
  ),
};
