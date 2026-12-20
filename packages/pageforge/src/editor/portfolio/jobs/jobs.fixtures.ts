import { getMessages } from "@internal/config/i18n";
import type { JobMatch as Match } from "@mydevstudio/ui/portfolio";

import type { JobsData } from "./types";
export function match(
  id: string,
  url = `https://jobs.example.test/${encodeURIComponent(id)}`,
): Match {
  return {
    explanation: {
      matchedSkills: [],
      missingRequirements: [],
      reason: "A strong match for your accessibility experience.",
    },
    id,
    listing: {
      company: "River Studio",
      currency: "EUR",
      date: null,
      dateKind: "posted",
      description: "Build accessible apps",
      location: "Madrid",
      maximum: null,
      minimum: null,
      source: "chatgpt_research",
      title: id,
      url,
    },
    notified_at: null,
    score: null,
    state: "saved",
  };
}
export const application = (id: string, status: string) => ({
  draft: null,
  id,
  listing: match(id).listing,
  status,
});

export const inProgress: JobsData = {
  applications: [
    application("Frontend Engineer", "applied"),
    application("Design Systems Lead", "interview"),
  ],
  jobs: [match("Product Designer"), match("Frontend Engineer")],
  linkedInAlerts: null,
  pushPublicKey: null,
  runs: [],
  searches: [],
};

export const jobTrackerText = getMessages("en").studio.jobTracker;
