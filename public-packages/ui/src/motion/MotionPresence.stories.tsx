import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../__mocks__/StoryGallery";
import { ThemeScopeProvider } from "../theme/providers/theme-scope";
import { MotionPresence, type MotionPresenceProps } from "./MotionPresence";
import { useMotionPreference } from "./useMotionPreference";

const control = "w-fit rounded-md border bg-card px-sm py-s text-card-foreground";
const tile = "rounded-lg border bg-card p-md text-card-foreground";

function Replay({ children }: { children: React.ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <div className="grid gap-md">
      <button className={control} onClick={() => setRun(run + 1)} type="button">
        Replay
      </button>
      <div key={run}>{children}</div>
    </div>
  );
}

function Entrances() {
  return (
    <Replay>
      <div className="grid max-w-md gap-md">
        <div className={`motion-fade ${tile}`}>Fade · 150ms</div>
        <div className={`motion-slide ${tile}`}>Slide · 300ms</div>
        <div className="motion-expand">
          <div className="min-h-0 overflow-hidden">
            <div className={tile}>Expand · 300ms</div>
          </div>
        </div>
        <div className={`motion-reveal ${tile}`}>Reveal · 400ms</div>
        <ul className="motion-stagger grid gap-s">
          {["Stagger one", "Stagger two", "Stagger three"].map((item) => (
            <li className={tile} key={item}>
              {item}
            </li>
          ))}
        </ul>
        <div className={`motion-shimmer ${tile} bg-primary text-primary-foreground`}>
          Shimmer · one sweep
        </div>
      </div>
    </Replay>
  );
}

function Interactions() {
  return (
    <div className="flex flex-wrap gap-md">
      <button className={`motion-press ${control}`} type="button">
        Press
      </button>
      <button className={`motion-lift ${control}`} type="button">
        Lift (hover or Tab)
      </button>
      <button
        className={`motion-press motion-lift ${control} disabled:opacity-50`}
        disabled
        type="button"
      >
        Disabled
      </button>
    </div>
  );
}

function Decorative() {
  return (
    <div className="grid max-w-md grid-cols-2 gap-lg">
      {[
        "motion-float",
        "motion-pulse",
        "motion-glow",
        "motion-spin",
        "motion-bounce",
        "motion-ping",
        "motion-wiggle",
      ].map((preset) => (
        <div className="grid justify-items-center gap-s text-sm" key={preset}>
          <span className={`${preset} size-10 rounded-md bg-primary`} />
          {preset}
        </div>
      ))}
    </div>
  );
}

function Presence() {
  const [show, setShow] = useState(true);
  const [preset, setPreset] = useState<NonNullable<MotionPresenceProps["preset"]>>("fade");
  const { transitions } = useMotionPreference();
  return (
    <div className="grid max-w-md gap-md">
      <div className="flex flex-wrap gap-s">
        {(["fade", "scale", "slide", "expand"] as const).map((name) => (
          <button
            aria-pressed={preset === name}
            className={`${control} aria-pressed:border-primary`}
            key={name}
            onClick={() => setPreset(name)}
            type="button"
          >
            {name}
          </button>
        ))}
        <button className={control} onClick={() => setShow(!show)} type="button">
          {show ? "Remove" : "Add"}
        </button>
      </div>
      <p className="text-sm text-muted-foreground">Motion is {transitions ? "on" : "off"}.</p>
      <MotionPresence preset={preset} show={show}>
        <div className={tile}>Animates on the way in and out.</div>
      </MotionPresence>
    </div>
  );
}

const meta = {
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Motion/Motion Presence",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: () => <Entrances /> };
export const PressAndLift: Story = { render: () => <Interactions /> };
export const DecorativeEffects: Story = { render: () => <Decorative /> };
export const PresenceExit: Story = { render: () => <Presence /> };

/** The "None" preferences. The device's reduced-motion setting has the same result. */
export const PreferenceNone: Story = {
  render: () => (
    <ThemeScopeProvider
      appearance={{ animation: "none", transition: "none" }}
      className="grid gap-lg"
    >
      <Entrances />
      <Decorative />
      <Presence />
    </ThemeScopeProvider>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        DecorativeEffects,
        Default,
        default: meta,
        PreferenceNone,
        PresenceExit,
        PressAndLift,
      }}
      wide
    />
  ),
};
