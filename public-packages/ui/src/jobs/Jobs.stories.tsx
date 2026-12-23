import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../story-helpers/VariantGallery";
import { JobsDashboard } from "./JobsDashboard";
import { JobTracker } from "./JobTracker";
import { LinkedInInbox } from "./LinkedInInbox";
import { RoleOverview } from "./RoleOverview";
import { SearchForm } from "./SearchForm";
import type { JobActions, JobsData, JobTrackerGroups, JobTrackerLabels } from "./types";

const listing = {
  company: "Fieldwork Studio",
  currency: "EUR",
  date: "2026-01-02",
  dateKind: "posted",
  description: "Design tools for public libraries.",
  location: "Remote",
  maximum: 70000,
  minimum: 55000,
  source: "Example board",
  title: "Product designer",
  url: "https://example.com/role",
} as const;
const text: JobTrackerLabels = {
  applied: "Applied",
  dismissed: "Dismissed",
  empty: "Nothing here yet.",
  interview: "Interview",
  markApplied: "Mark applied",
  markInterview: "Mark interview",
  note: "Jobs are private to you.",
  offer: "Offer",
  open: "Open role",
  opened: "Opened",
  original: "Original listing",
  preparing: "Preparing",
  rejected: "Rejected",
  saved: "Saved",
  tab: "Tracker",
  title: "Job tracker",
  unavailable: "Unavailable",
  withdrawn: "Withdrawn",
};
const actions: JobActions = {
  onDeleteSearch: fn(),
  onDiscardAlert: fn(),
  onDraft: fn(),
  onEditDraft: fn(),
  onForwardingChange: fn(),
  onOpen: fn(),
  onRefresh: fn(),
  onReviewAlert: fn(),
  onSaveSearch: fn(async () => true),
  onStateChange: fn(),
  onStatusChange: fn(),
};
const groups: JobTrackerGroups = {
  applied: [{ id: "one", listing }],
  interview: [],
  saved: [{ id: "two", listing }],
};
const emptyGroups: JobTrackerGroups = { applied: [], interview: [], saved: [] };
const inbox = {
  address: "jobs@example.com",
  jobs: [{ id: "alert", sourceId: "1", title: "Designer", url: "https://example.com/1" }],
};
const data: JobsData = {
  applications: [],
  jobs: [
    {
      explanation: {
        matchedSkills: ["Research"],
        missingRequirements: ["Budgets"],
        reason: "Matches your library work.",
      },
      id: "one",
      listing,
      notified_at: null,
      score: 82,
      state: "new",
    },
  ],
  linkedInAlerts: inbox,
  runs: [],
  searches: [],
};
const dashboard = {
  actions,
  baseCvUrl: "#cv",
  busy: false,
  cvUrl: (id: string) => `#cv-${id}`,
  data,
  feedback: "",
  groups,
  statuses: ["applied", "interview"],
  text,
};

const meta = {
  component: JobTracker,
  parameters: { layout: "padded" },
  title: "UI/Portfolio/Jobs",
} satisfies Meta<typeof JobTracker>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["Dashboard", <JobsDashboard key="dashboard" {...dashboard} />],
        [
          "Tracker",
          <JobTracker
            busy={false}
            groups={groups}
            key="tracker"
            onStatusChange={fn()}
            statuses={dashboard.statuses}
            text={text}
          />,
        ],
        [
          "Tracker empty",
          <JobTracker
            busy
            groups={emptyGroups}
            key="empty"
            onStatusChange={fn()}
            statuses={dashboard.statuses}
            text={text}
          />,
        ],
        ["LinkedIn inbox", <LinkedInInbox actions={actions} busy={false} inbox={inbox} key="in" />],
        [
          "LinkedIn inbox empty",
          <LinkedInInbox
            actions={actions}
            busy={false}
            inbox={{ address: null, jobs: [] }}
            key="none"
          />,
        ],
        [
          "Role overview",
          <RoleOverview
            busy={false}
            description={listing.description}
            key="role"
            listing={listing}
            metadata={["Remote", "Full time"]}
            onOpen={fn()}
            text={text}
          />,
        ],
        ["New search", <SearchForm actions={actions} busy={false} key="search" />],
      ]}
      wide
    />
  ),
};
