import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { DraftRecovery } from "./DraftRecovery";
import type { DraftRecoveryState } from "./types";

const noop = () => {
  /* Static presentation story; persistence is exercised in browser tests. */
};
const recovery = {
  candidate: null,
  discard: noop,
  restore: noop,
  retry: noop,
  stale: false,
  status: "saved" as const,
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

const found: NonNullable<DraftRecoveryState["candidate"]> = {
  at: Date.UTC(2026, 11, 8, 12),
  value: {
    isPublic: false,
    profile: { name: "Eva" },
    step: "details",
    tab: "About",
    username: "example",
  },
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

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <StoryGallery stories={{ ApprovedStates, Conflict, default: meta, Failed, Saved }} />
  ),
};
