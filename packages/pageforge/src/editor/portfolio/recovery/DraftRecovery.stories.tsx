import type { Meta, StoryObj } from "@storybook/react-vite";

import { profile } from "@internal/types";

import { DraftRecovery } from "./DraftRecovery";
import type { RecoveryController } from "./types";

const noop = () => {
  /* Static presentation story; persistence is exercised in browser tests. */
};
const recovery = {
  candidate: null,
  conflict: noop,
  discard: noop,
  restore: noop,
  retry: noop,
  saved: noop,
  stale: false,
  status: "saved" as const,
  stop: noop,
};
const meta = {
  args: { recovery },
  component: DraftRecovery,
  title: "PageForge/Portfolio/Recovery/Draft Recovery",
} satisfies Meta<typeof DraftRecovery>;
export default meta;
export const Saved: StoryObj<typeof meta> = {};
export const Failed: StoryObj<typeof meta> = {
  args: { recovery: { ...recovery, status: "failed" } },
};
export const Conflict: StoryObj<typeof meta> = { args: { recovery: { ...recovery, stale: true } } };

const found: NonNullable<RecoveryController["candidate"]> = {
  at: Date.UTC(2026, 11, 8, 12),
  revision: 1,
  value: { isPublic: false, profile, step: "details", tab: "About", username: "example" },
  version: 1,
};

export const ApprovedStates: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid w-[450px] max-w-full gap-sm">
      {(["checking", "idle", "pending", "saving", "saved", "failed"] as const).map((status) => (
        <DraftRecovery key={status} recovery={{ ...recovery, status }} />
      ))}
      <DraftRecovery recovery={{ ...recovery, stale: true }} />
      <DraftRecovery recovery={{ ...recovery, candidate: found }} />
    </div>
  ),
};
