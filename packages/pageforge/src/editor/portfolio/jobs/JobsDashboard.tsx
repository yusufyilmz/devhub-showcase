"use client";
import { useMessages } from "@internal/config/i18n/react";
import {
  JobsDashboard as Dashboard,
  type JobActions,
  type JobSearchFilters as SearchFilters,
} from "@mydevstudio/ui/portfolio";

import type { JobsDashboardOptions, JobsData } from "./types";

function trackerRows({ jobs, applications }: JobsData) {
  const advanced = new Set(
    applications
      .filter(({ status }) => status !== "preparing" && status !== "opened")
      .map(({ id }) => id),
  );
  return {
    applied: applications.filter((row) => row.status === "applied"),
    interview: applications.filter((row) => row.status === "interview"),
    saved: jobs.filter((job) => job.state === "saved" && !advanced.has(job.id)),
  };
}

function readFilters(form: FormData): SearchFilters {
  const get = (field: string) => String(form.get(field) ?? "").trim();
  const salary = (field: string) => (get(field) ? Number(get(field)) : null);
  return {
    country: get("country").toLowerCase(),
    currency: get("currency").toUpperCase(),
    employment: get("employment"),
    excludedCompanies: get("excludedCompanies"),
    excludedKeywords: get("excludedKeywords"),
    experience: get("experience"),
    keywords: get("keywords"),
    location: get("location"),
    maximum: salary("maximum"),
    minimum: salary("minimum"),
    postedDays: Number(get("postedDays")),
    preferredCompanies: get("preferredCompanies"),
    sponsorship: form.has("sponsorship"),
    title: get("title"),
    workplace: get("workplace"),
  };
}

export function JobsDashboard({ run, ...props }: JobsDashboardOptions) {
  const text = useMessages().studio.jobTracker;
  const actions: JobActions = {
    onDeleteSearch: (id) => run({ action: "delete", id }),
    onDiscardAlert: (id) => run({ action: "discardLinkedInJob", id }),
    onDraft: (id) => run({ action: "draft", id }),
    onEditDraft: async (id, fields, draft) => {
      const value = (name: string) => String(fields.get(name));
      await run({
        action: "editDraft",
        draft: {
          answers: draft.answers.map(({ question }, index) => ({
            answer: value(`answer-${index}`),
            question,
          })),
          coverLetter: value("letter"),
          summary: value("summary"),
        },
        id,
      });
    },
    onForwardingChange: (enabled) =>
      run({ action: enabled ? "enableLinkedInAlerts" : "disableLinkedInAlerts" }),
    onOpen: (id) => run({ action: "open", id }),
    onRefresh: () => run({ action: "refresh" }),
    onReviewAlert: (id, form) =>
      run({ action: "reviewLinkedInJob", id, job: Object.fromEntries(form) }),
    onSaveSearch: (id, form) =>
      run({
        action: "search",
        id,
        search: {
          enabled: form.has("enabled"),
          filters: readFilters(form),
          hours: Number(form.get("hours")),
          name: form.get("name"),
          threshold: Number(form.get("threshold")),
        },
      }),
    onStateChange: (id, state) => run({ action: "state", id, state }),
    onStatusChange: (id, status) => run({ action: "application", id, status }),
  };
  return <Dashboard {...props} actions={actions} groups={trackerRows(props.data)} text={text} />;
}
