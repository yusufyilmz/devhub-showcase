import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { PublicationControls } from "./PublicationControls";
import { PublicationSchedule } from "./PublicationSchedule";

const controls = {
  blocked: false,
  busy: false,
  dirty: false,
  error: "",
  message: "Your portfolio is private.",
  onCancel: fn(),
  onPasswordChange: fn(),
  onPublish: fn(),
  onRefresh: fn(),
  onReview: fn(),
  onWithdraw: fn(),
  password: "",
  publishDisabled: false,
  refreshDisabled: false,
  requiresPassword: false,
  revision: 4,
  stale: false,
};
const schedule = {
  busy: false,
  confirmDisabled: false,
  error: "",
  local: "2026-01-10T09:00",
  onCancel: fn(),
  onConfirm: fn(),
  onLocalChange: fn(),
  onRefresh: fn(),
  records: [
    {
      cancellable: true,
      error: null,
      id: "job",
      revision: 4,
      run_at: "2026-01-10T08:00:00Z",
      state: "pending",
      timezone: "Europe/Madrid",
      username: "alex",
    },
  ],
  reviewing: false,
  revision: 4,
  timezone: "Europe/Madrid",
};
const snapshot = { after: { name: "Alex Morgan" }, before: { name: "Alex" } };

const meta = {
  component: PublicationControls,
  parameters: { layout: "padded" },
  title: "UI/Portfolio/Publication",
} satisfies Meta<typeof PublicationControls>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["Private", <PublicationControls key="private" {...controls} />],
        [
          "Reviewing",
          <PublicationControls
            key="review"
            {...controls}
            comparison={{ cv: snapshot, website: snapshot }}
            requiresPassword
          />,
        ],
        [
          "Published, unsaved and failed",
          <PublicationControls
            key="published"
            {...controls}
            dirty
            error="Publishing failed."
            publishedHref="#published"
            stale
          />,
        ],
        ["Scheduled", <PublicationSchedule key="scheduled" {...schedule} />],
        [
          "Choosing a time",
          <PublicationSchedule
            key="choosing"
            {...schedule}
            instant="2026-01-10T08:00:00Z"
            records={[]}
            reviewing
          />,
        ],
      ]}
    />
  ),
};
